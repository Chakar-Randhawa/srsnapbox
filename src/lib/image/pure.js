// Pure image helpers (no DOM) so they can be unit-tested in Node.

export function fitWithin(w, h, maxW, maxH, upscale = false) {
  const k = Math.min(upscale ? Infinity : 1, (maxW || Infinity) / w, (maxH || Infinity) / h);
  return { w: Math.max(1, Math.round(w * k)), h: Math.max(1, Math.round(h * k)) };
}

export const toHex = (r, g, b) => '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
export const textOn = ([r, g, b]) => ((0.299 * r + 0.587 * g + 0.114 * b) > 150 ? '#1D2733' : '#FFFFFF');

/** Median-cut palette from RGBA pixel data. Returns [{ hex, rgb, share }] ordered by how much of the image each colour covers. */
export function extractPalette(data, count = 6) {
  const px = [];
  const step = Math.max(1, Math.floor(data.length / 4 / 40000));
  for (let i = 0; i < data.length; i += 4 * step) {
    if (data[i + 3] < 125) continue;
    px.push([data[i], data[i + 1], data[i + 2]]);
  }
  if (!px.length) return [];
  let boxes = [px];
  while (boxes.length < count) {
    let bi = -1, best = 0, ch = 0, cut = 0;
    boxes.forEach((b, i) => {
      if (b.length < 2) return;
      for (let c = 0; c < 3; c++) {
        let mn = 255, mx = 0;
        for (const p of b) { if (p[c] < mn) mn = p[c]; if (p[c] > mx) mx = p[c]; }
        const score = (mx - mn) * Math.sqrt(b.length);
        if (mx > mn && score > best) { best = score; bi = i; ch = c; cut = (mn + mx) / 2; }
      }
    });
    if (bi < 0) break;
    const lo = [], hi = [];
    for (const p of boxes[bi]) (p[ch] <= cut ? lo : hi).push(p);
    boxes.splice(bi, 1, lo, hi);
  }
  return boxes.map((b) => {
    const s = [0, 0, 0];
    for (const p of b) { s[0] += p[0]; s[1] += p[1]; s[2] += p[2]; }
    const rgb = s.map((v) => Math.round(v / b.length));
    return { hex: toHex(...rgb), rgb, share: b.length / px.length };
  }).sort((a, b) => b.share - a.share);
}

/** entries: [{ size, bytes }] where bytes is a PNG. Returns an .ico file. */
export function buildIco(entries) {
  const n = entries.length, head = 6 + 16 * n;
  const out = new Uint8Array(head + entries.reduce((a, e) => a + e.bytes.length, 0));
  const dv = new DataView(out.buffer);
  dv.setUint16(2, 1, true); dv.setUint16(4, n, true);
  let off = head;
  entries.forEach((e, i) => {
    const o = 6 + 16 * i, s = e.size >= 256 ? 0 : e.size;
    out[o] = s; out[o + 1] = s;
    dv.setUint16(o + 4, 1, true); dv.setUint16(o + 6, 32, true);
    dv.setUint32(o + 8, e.bytes.length, true); dv.setUint32(o + 12, off, true);
    out.set(e.bytes, off); off += e.bytes.length;
  });
  return out;
}

const esc = (s) => s.replace(/([\\;,:"])/g, '\\$1');
export function wifiString({ ssid, password = '', security = 'WPA', hidden = false }) {
  const open = security === 'nopass';
  return `WIFI:T:${open ? 'nopass' : security};S:${esc(ssid)};${open ? '' : `P:${esc(password)};`}${hidden ? 'H:true;' : ''};`;
}

// ---------- EXIF ----------
const TYPE_SIZE = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 7: 1, 9: 4, 10: 8 };

export function parseExif(u8) {
  try {
    if (u8[0] !== 0xff || u8[1] !== 0xd8) return null;
    let p = 2;
    while (p + 4 < u8.length && u8[p] === 0xff) {
      const marker = u8[p + 1], len = (u8[p + 2] << 8) | u8[p + 3];
      if (marker === 0xe1 && u8[p + 4] === 0x45 && u8[p + 5] === 0x78 && u8[p + 6] === 0x69 && u8[p + 7] === 0x66) return readTiff(u8, p + 10);
      if (marker === 0xda) break;
      p += 2 + len;
    }
  } catch { /* fall through */ }
  return null;
}

function readTiff(u8, base) {
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  const le = u8[base] === 0x49;
  const u16 = (o) => dv.getUint16(o, le), u32 = (o) => dv.getUint32(o, le);
  if (u16(base + 2) !== 42) return null;
  const val = (type, count, o) => {
    if (type === 2) { let s = ''; for (let i = 0; i < count; i++) { const c = u8[o + i]; if (!c) break; s += String.fromCharCode(c); } return s.trim(); }
    const out = [];
    for (let i = 0; i < count; i++) {
      if (type === 3) out.push(u16(o + i * 2));
      else if (type === 4) out.push(u32(o + i * 4));
      else if (type === 1 || type === 7) out.push(u8[o + i]);
      else if (type === 5) { const d = u32(o + i * 8 + 4); out.push(d ? u32(o + i * 8) / d : 0); }
      else if (type === 10) { const d = dv.getInt32(o + i * 8 + 4, le); out.push(d ? dv.getInt32(o + i * 8, le) / d : 0); }
      else if (type === 9) out.push(dv.getInt32(o + i * 4, le));
    }
    return count === 1 ? out[0] : out;
  };
  const ifd = (off) => {
    const tags = {}, o = base + off;
    if (o + 2 > u8.length) return tags;
    const n = u16(o);
    for (let i = 0; i < n; i++) {
      const e = o + 2 + i * 12;
      if (e + 12 > u8.length) break;
      const tag = u16(e), type = u16(e + 2), count = u32(e + 4), size = (TYPE_SIZE[type] || 1) * count;
      const vo = size <= 4 ? e + 8 : base + u32(e + 8);
      if (vo + size > u8.length || count > 65535) continue;
      tags[tag] = val(type, count, vo);
    }
    return tags;
  };
  const i0 = ifd(u32(base + 4));
  const ex = i0[0x8769] !== undefined ? ifd(i0[0x8769]) : {};
  const gp = i0[0x8825] !== undefined ? ifd(i0[0x8825]) : {};
  const dms = (v, ref) => (Array.isArray(v) && v.length >= 3 ? (v[0] + v[1] / 60 + v[2] / 3600) * (ref === 'S' || ref === 'W' ? -1 : 1) : null);
  const lat = dms(gp[2], gp[1]), lon = dms(gp[4], gp[3]);
  return {
    make: i0[0x010f], model: i0[0x0110], software: i0[0x0131], dateTime: i0[0x0132], orientation: i0[0x0112],
    dateTimeOriginal: ex[0x9003], exposureTime: ex[0x829a], fNumber: ex[0x829d], iso: ex[0x8827], focalLength: ex[0x920a], lens: ex[0xa434],
    gps: lat != null && lon != null ? { lat, lon, altitude: gp[6] } : null,
    tagCount: Object.keys(i0).length + Object.keys(ex).length + Object.keys(gp).length,
  };
}

/** In-place colour adjustment on RGBA data. b, c, s are -100..100. */
export function adjustPixels(data, { b = 0, c = 0, s = 0, gray = false, sepia = false }) {
  const add = b * 2.55, cc = c * 2.55, f = (259 * (cc + 255)) / (255 * (259 - cc)), sat = 1 + s / 100;
  for (let i = 0; i < data.length; i += 4) {
    let r = data[i], g = data[i + 1], bl = data[i + 2];
    r += add; g += add; bl += add;
    r = (r - 128) * f + 128; g = (g - 128) * f + 128; bl = (bl - 128) * f + 128;
    const l = 0.299 * r + 0.587 * g + 0.114 * bl;
    r = l + (r - l) * sat; g = l + (g - l) * sat; bl = l + (bl - l) * sat;
    if (gray) { const y = 0.299 * r + 0.587 * g + 0.114 * bl; r = g = bl = y; }
    if (sepia) {
      const nr = 0.393 * r + 0.769 * g + 0.189 * bl, ng = 0.349 * r + 0.686 * g + 0.168 * bl, nb = 0.272 * r + 0.534 * g + 0.131 * bl;
      r = nr; g = ng; bl = nb;
    }
    data[i] = r; data[i + 1] = g; data[i + 2] = bl;
  }
  return data;
}

export const smsString = (number, message = '') => `SMSTO:${number.replace(/\s+/g, '')}:${message}`;

const vEsc = (v) => String(v).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/;/g, '\\;').replace(/,/g, '\\,');
export function vcardString({ first = '', last = '', org = '', title = '', phone = '', email = '', url = '' }) {
  const lines = ['BEGIN:VCARD', 'VERSION:3.0', `N:${vEsc(last)};${vEsc(first)};;;`, `FN:${vEsc([first, last].filter(Boolean).join(' '))}`];
  if (org) lines.push(`ORG:${vEsc(org)}`);
  if (title) lines.push(`TITLE:${vEsc(title)}`);
  if (phone) lines.push(`TEL;TYPE=CELL:${phone.replace(/\s+/g, '')}`);
  if (email) lines.push(`EMAIL:${email}`);
  if (url) lines.push(`URL:${url}`);
  lines.push('END:VCARD');
  return lines.join('\n');
}

/** Suggests brightness / contrast / saturation values (-100..100) that stretch the tonal range of RGBA data. */
export function autoEnhance(data) {
  const hist = new Uint32Array(256);
  let n = 0;
  for (let i = 0; i < data.length; i += 16) {
    hist[Math.round(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2])]++; n++;
  }
  if (!n) return { b: 0, c: 0, s: 0 };
  const pct = (p) => { let acc = 0; for (let v = 0; v < 256; v++) { acc += hist[v]; if (acc >= n * p) return v; } return 255; };
  const lo = pct(0.01), hi = pct(0.99);
  if (hi - lo < 10) return { b: 0, c: 0, s: 0 };
  const F = Math.min(2.5, Math.max(1, 255 / (hi - lo)));
  const add = 128 - 128 / F - lo;
  const cc = (66045 * (F - 1)) / (259 + 255 * F);
  const clamp = (v) => Math.max(-100, Math.min(100, Math.round(v)));
  return { b: clamp(add / 2.55), c: clamp(cc / 2.55), s: F > 1.15 ? 8 : 0 };
}
