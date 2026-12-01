import { canvasToBlob, downloadBlob, zipAndDownload } from '@/lib/pdf/engine';
import { toast } from '@/lib/notify';

export async function loadBitmap(file) {
  try { return await createImageBitmap(file, { imageOrientation: 'from-image' }); }
  catch {
    try { return await createImageBitmap(file); }
    catch { throw new Error(`"${file.name}" could not be opened as an image.`); }
  }
}

export function newCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

/** High-quality resize: halves repeatedly, then a final draw, which avoids the jagged look of one big jump. */
export function resizeCanvas(src, w, h) {
  let cur = src;
  while (cur.width / 2 >= w && cur.height / 2 >= h) {
    const t = newCanvas(Math.max(w, Math.floor(cur.width / 2)), Math.max(h, Math.floor(cur.height / 2)));
    const x = t.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(cur, 0, 0, t.width, t.height);
    cur = t;
  }
  const out = newCanvas(w, h);
  const x = out.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(cur, 0, 0, w, h);
  return out;
}

export function flatten(canvas, color = '#ffffff') {
  const c = newCanvas(canvas.width, canvas.height);
  const x = c.getContext('2d');
  x.fillStyle = color; x.fillRect(0, 0, c.width, c.height); x.drawImage(canvas, 0, 0);
  return c;
}

export const MIME = { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp' };

/** Encodes a canvas. Some browsers cannot write WebP, so the real extension comes back with the blob. */
export async function encode(canvas, format, quality = 0.9) {
  const src = format === 'jpg' ? flatten(canvas) : canvas;
  const blob = await canvasToBlob(src, MIME[format], quality);
  const ext = blob.type === 'image/jpeg' ? 'jpg' : blob.type === 'image/webp' ? 'webp' : 'png';
  return { blob, ext, fellBack: ext !== format };
}

export const stem = (name) => name.replace(/\.[^.]+$/, '');
export const outName = (name, suffix, ext) => `${stem(name)}${suffix}.${ext}`;
export const sourceFormat = (file) => (file.type === 'image/jpeg' ? 'jpg' : file.type === 'image/webp' ? 'webp' : 'png');

export async function saveResults(results, zipName) {
  if (results.length === 1) { downloadBlob(results[0].blob, results[0].name); return; }
  const seen = {};
  const files = results.map((r) => {
    const n = (seen[r.name] = (seen[r.name] || 0) + 1);
    return { name: n > 1 ? r.name.replace(/(\.[^.]+)$/, `-${n}$1`) : r.name, data: r.blob };
  });
  await zipAndDownload(files, zipName);
}

export async function copyText(text) {
  try { await navigator.clipboard.writeText(text); toast('Copied to clipboard', 'success'); return true; }
  catch {
    const t = document.createElement('textarea');
    t.value = text; t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch {}
    t.remove();
    if (ok) toast('Copied to clipboard', 'success');
    return ok;
  }
}
