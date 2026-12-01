// Browser-side helpers: pdf.js rendering, thumbnails, downloads.
let pdfjsPromise;
export function getPdfjs() {
  if (!pdfjsPromise) {
    // The legacy build also runs on older Safari and Android browsers.
    if (typeof Promise.withResolvers !== 'function') {
      Promise.withResolvers = function () { let resolve, reject; const promise = new Promise((a, b) => { resolve = a; reject = b; }); return { promise, resolve, reject }; };
    }
    pdfjsPromise = import('pdfjs-dist/legacy/build/pdf.mjs').then((m) => {
      m.GlobalWorkerOptions.workerSrc = '/workers/pdf.worker.min.mjs';
      return m;
    });
  }
  return pdfjsPromise;
}

export async function readFile(file) {
  return new Uint8Array(await file.arrayBuffer());
}

/** Opens a PDF with pdf.js. A copy of the bytes is passed because pdf.js transfers its buffer. */
export async function openPdf(bytes) {
  const pdfjs = await getPdfjs();
  return pdfjs.getDocument({
    data: bytes.slice(),
    cMapUrl: '/pdfjs/cmaps/', cMapPacked: true,
    standardFontDataUrl: '/pdfjs/standard_fonts/',
  }).promise;
}

export function openError(e, name) {
  if (e?.name === 'PasswordException') return `"${name}" is password-protected. Remove the password first.`;
  return `"${name}" could not be read as a PDF. It may be damaged.`;
}

export async function renderPage(pdf, pageNumber, { scale = 1, maxPixels = 16e6 } = {}) {
  const page = await pdf.getPage(pageNumber);
  let vp = page.getViewport({ scale });
  const px = vp.width * vp.height;
  if (px > maxPixels) {
    vp = page.getViewport({ scale: scale * Math.sqrt(maxPixels / px) });
  }
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(vp.width);
  canvas.height = Math.ceil(vp.height);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvasContext: ctx, viewport: vp }).promise;
  page.cleanup();
  return canvas;
}

export async function thumbnail(pdf, pageNumber, width = 160) {
  const page = await pdf.getPage(pageNumber);
  const base = page.getViewport({ scale: 1 });
  const canvas = await renderPage(pdf, pageNumber, { scale: width / base.width });
  return canvas.toDataURL('image/jpeg', 0.72);
}

export const canvasToBlob = (canvas, type = 'image/png', quality) =>
  new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('The browser could not encode this image.'))), type, quality));

export const blobExt = (blob) => (blob.type === 'image/jpeg' ? 'jpg' : blob.type === 'image/webp' ? 'webp' : 'png');

export const blobBytes = async (blob) => new Uint8Array(await blob.arrayBuffer());

import { announceDownload } from '@/lib/notify';

export function downloadBlob(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  announceDownload(blob, name);
}

export const downloadBytes = (bytes, name, type = 'application/pdf') => downloadBlob(new Blob([bytes], { type }), name);

export async function zipAndDownload(files, zipName) {
  const { default: JSZip } = await import('jszip');
  const zip = new JSZip();
  files.forEach((f) => zip.file(f.name, f.data));
  downloadBlob(await zip.generateAsync({ type: 'blob' }), zipName);
}

export function formatBytes(n) {
  if (n < 1024) return `${n} B`;
  if (n < 1048576) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1048576).toFixed(2)} MB`;
}

export const baseName = (name) => name.replace(/\.[^.]+$/, '');
