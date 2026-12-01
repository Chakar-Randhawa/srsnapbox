import { acceptsFile } from './files';
// A file passed from one tool to the next. It lives in memory only and survives client-side navigation.
let held = null;
export const setHandoff = (file) => { held = file; };
export function takeHandoff(accept) {
  if (!held || !acceptsFile(accept, held)) return null;
  const f = held; held = null; return f;
}
