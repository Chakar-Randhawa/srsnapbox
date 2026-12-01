/** Ranks tools for a search box. Every word typed must match something. */
export function searchTools(tools, query, limit = 8) {
  const q = query.trim().toLowerCase();
  if (!q) return tools.slice(0, limit);
  const tokens = q.split(/\s+/);
  const scored = [];
  for (const t of tools) {
    const title = t.title.toLowerCase(), short = t.short.toLowerCase(), kw = (t.keywords || []).join(' ').toLowerCase();
    let total = 0, ok = true;
    for (const tok of tokens) {
      let s = 0;
      if (title.startsWith(tok)) s = 5; else if (title.includes(tok)) s = 4; else if (kw.includes(tok)) s = 3; else if (short.includes(tok)) s = 1;
      if (!s) { ok = false; break; }
      total += s;
    }
    if (ok) scored.push([total, t]);
  }
  return scored.sort((a, b) => b[0] - a[0]).map((x) => x[1]).slice(0, limit);
}
