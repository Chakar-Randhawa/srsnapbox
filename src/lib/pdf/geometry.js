// Text-position helpers for finding things to redact. Pure, so they can be tested in Node with pdf.js.

/** Box (fractions of the displayed page, from the top-left) that covers a pdf.js text item. */
export function itemBox(item, vt, vw, vh) {
  const [a, b, c, d, e, f] = item.transform;
  const len = Math.hypot(a, b) || 1;
  const ux = a / len, uy = b / len, nx = -uy, ny = ux;
  const w = item.width, h = item.height || Math.hypot(c, d);
  const pts = [[0, -0.3], [1, -0.3], [1, 1.1], [0, 1.1]].map(([s, t]) => {
    const x = e + ux * w * s + nx * h * t, y = f + uy * w * s + ny * h * t;
    return [vt[0] * x + vt[2] * y + vt[4], vt[1] * x + vt[3] * y + vt[5]];
  });
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const x0 = Math.max(0, Math.min(...xs)), x1 = Math.min(vw, Math.max(...xs));
  const y0 = Math.max(0, Math.min(...ys)), y1 = Math.min(vh, Math.max(...ys));
  return { x: x0 / vw, y: y0 / vh, w: Math.max(0, x1 - x0) / vw, h: Math.max(0, y1 - y0) / vh };
}

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Builds a test(str) function from the options chosen in the Redact tool. */
export function buildMatcher({ email, phone, longNumbers, words }) {
  const res = [];
  if (email) res.push(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  if (phone) res.push(/(?:\+?\d[\s().-]?){7,}\d/);
  if (longNumbers) res.push(/(?:\d[ -]?){9,}\d/);
  (words || []).map((w) => w.trim()).filter(Boolean).forEach((w) => res.push(new RegExp(escapeRe(w), 'i')));
  return (str) => res.some((r) => r.test(str));
}
