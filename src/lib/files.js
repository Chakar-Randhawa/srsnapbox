// True when a file matches an accept list like the one of an input element: extensions, exact types, a type group such as image or any type.
export function acceptsFile(accept, f) {
  const rules = accept.split(',').map((s) => s.trim().toLowerCase());
  return rules.some((r) => {
    if (r === '*/*' || r === '*') return true;
    if (r.startsWith('.')) return f.name.toLowerCase().endsWith(r);
    if (r.endsWith('/*')) return f.type.startsWith(r.slice(0, -1));
    return f.type === r;
  });
}
