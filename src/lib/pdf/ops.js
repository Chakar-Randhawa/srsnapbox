// Pure PDF operations built on pdf-lib. No DOM access, so they can be tested in Node.
import { PDFDocument, StandardFonts, rgb, degrees, PDFName, PDFHexString, PDFDict } from 'pdf-lib';

const BRAND = 'SRSnapBox';

export async function loadDoc(bytes) {
  try {
    return await PDFDocument.load(bytes, { updateMetadata: false });
  } catch (e) {
    if (e?.name === 'EncryptedPDFError' || /encrypt/i.test(String(e?.message))) {
      throw new Error('This PDF is password-protected. Remove the password first, then try again.');
    }
    throw new Error('This file could not be read as a PDF. It may be damaged.');
  }
}

async function newDoc() {
  const d = await PDFDocument.create();
  d.setProducer(BRAND);
  d.setCreator(BRAND);
  return d;
}

/** "1-3, 5, 8-" -> zero-based page indexes. Throws readable errors. */
export function parseRanges(text, max) {
  const parts = String(text).split(',').map((s) => s.trim()).filter(Boolean);
  if (!parts.length) throw new Error('Enter at least one page or range, for example 1-3, 5.');
  const out = [];
  for (const p of parts) {
    const m = /^(\d*)\s*-\s*(\d*)$/.exec(p);
    let a, b;
    if (m && (m[1] || m[2])) { a = m[1] ? +m[1] : 1; b = m[2] ? +m[2] : max; }
    else if (/^\d+$/.test(p)) { a = b = +p; }
    else throw new Error(`"${p}" is not a valid page or range.`);
    if (a < 1 || b > max || a > b) throw new Error(`"${p}" is outside this document (pages 1 to ${max}).`);
    for (let i = a; i <= b; i++) out.push(i - 1);
  }
  return out;
}

export async function mergeDocs(items) {
  const out = await newDoc();
  for (const it of items) {
    const src = await loadDoc(it.bytes);
    const pages = await out.copyPages(src, it.indexes ?? src.getPageIndices());
    pages.forEach((p) => out.addPage(p));
  }
  return out.save();
}

export async function extractPages(bytes, indexes) {
  const src = await loadDoc(bytes);
  const out = await newDoc();
  (await out.copyPages(src, indexes)).forEach((p) => out.addPage(p));
  return out.save();
}

export async function splitGroups(bytes, groups) {
  const src = await loadDoc(bytes);
  const files = [];
  for (const g of groups) {
    const out = await newDoc();
    (await out.copyPages(src, g)).forEach((p) => out.addPage(p));
    files.push(await out.save());
  }
  return files;
}

/** spec: [{ index, rotate }] or [{ blank: true }] in the desired output order. rotate is extra degrees (multiples of 90). */
export async function organize(bytes, spec) {
  const src = await loadDoc(bytes);
  const out = await newDoc();
  const real = spec.filter((x) => !x.blank);
  const copied = await out.copyPages(src, real.map((x) => x.index));
  let k = 0;
  let size = (() => { const v = viewInfo(src.getPage(0)); return [v.Wd, v.Hd]; })();
  for (const item of spec) {
    if (item.blank) { out.addPage(size); continue; }
    const p = copied[k++];
    const extra = item.rotate || 0;
    if (extra) p.setRotation(degrees((((p.getRotation().angle + extra) % 360) + 360) % 360));
    out.addPage(p);
    const v = viewInfo(p);
    size = [v.Wd, v.Hd];
  }
  return out.save();
}

/** Rewrites the file without unused objects. Tries two rewrites and keeps the smaller one. */
export async function optimizeStructure(bytes) {
  const plain = await (await loadDoc(bytes)).save({ useObjectStreams: true });
  let best = plain;
  const src = await loadDoc(bytes);
  const hasForm = !!src.catalog.get(PDFName.of('AcroForm'));
  const hasOutline = !!src.catalog.get(PDFName.of('Outlines'));
  if (!hasForm && !hasOutline) {
    const out = await newDoc();
    (await out.copyPages(src, src.getPageIndices())).forEach((pg) => out.addPage(pg));
    const t = src.getTitle(), a = src.getAuthor();
    if (t) out.setTitle(t);
    if (a) out.setAuthor(a);
    const copy = await out.save({ useObjectStreams: true });
    if (copy.length < best.length) best = copy;
  }
  return best;
}

const SIZES = { a4: [595.28, 841.89], letter: [612, 792] };

/** items: [{ bytes, type: 'png' | 'jpg' }]  opts: { size: 'a4'|'letter'|'fit', orientation: 'auto'|'portrait'|'landscape', margin (pt) } */
export async function imagesToPdf(items, opts = {}) {
  const { size = 'a4', orientation = 'auto', margin = 0 } = opts;
  const out = await newDoc();
  for (const it of items) {
    const img = it.type === 'png' ? await out.embedPng(it.bytes) : await out.embedJpg(it.bytes);
    let pw, ph;
    if (size === 'fit') {
      pw = img.width * 0.75 + margin * 2; ph = img.height * 0.75 + margin * 2;
    } else {
      [pw, ph] = SIZES[size];
      const landscape = orientation === 'landscape' || (orientation === 'auto' && img.width > img.height);
      if (landscape) [pw, ph] = [ph, pw];
    }
    const page = out.addPage([pw, ph]);
    const k = Math.min((pw - margin * 2) / img.width, (ph - margin * 2) / img.height, size === 'fit' ? 0.75 : Infinity);
    const w = img.width * k, h = img.height * k;
    page.drawImage(img, { x: (pw - w) / 2, y: (ph - h) / 2, width: w, height: h });
  }
  return out.save();
}

function hexToRgb(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || '');
  const n = parseInt(m ? m[1] : '888888', 16);
  return rgb(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
}


/** Geometry of a page as it is DISPLAYED (crop box, with built-in /Rotate applied). */
export function viewInfo(page) {
  const cb = page.getCropBox();
  const R = (((page.getRotation().angle % 360) + 360) % 360);
  const swap = R % 180 !== 0;
  return { R, x0: cb.x, y0: cb.y, W: cb.width, H: cb.height, Wd: swap ? cb.height : cb.width, Hd: swap ? cb.width : cb.height };
}

/** Maps a point in the displayed page (X to the right, Y up, from the bottom-left of what you see) to page content coordinates. */
export function toContent(v, X, Y) {
  const dx = X, dy = v.Hd - Y; // dy measured down from the top-left of the display
  let cx, cy;
  if (v.R === 0) { cx = dx; cy = v.H - dy; }
  else if (v.R === 90) { cx = dy; cy = dx; }
  else if (v.R === 180) { cx = v.W - dx; cy = dy; }
  else { cx = v.W - dy; cy = v.H - dx; }
  return { x: v.x0 + cx, y: v.y0 + cy };
}

function drawCenteredView(page, v, font, text, size, X, Y, rot, color, opacity) {
  const w = font.widthOfTextAtSize(text, size);
  const h = font.heightAtSize(size, { descender: false });
  const t = (rot * Math.PI) / 180;
  const ox = X - ((w / 2) * Math.cos(t) - (h / 2) * Math.sin(t));
  const oy = Y - ((w / 2) * Math.sin(t) + (h / 2) * Math.cos(t));
  const p = toContent(v, ox, oy);
  page.drawText(text, { x: p.x, y: p.y, size, font, color, opacity, rotate: degrees(rot + v.R) });
}

function drawCenteredImage(page, v, img, w, h, X, Y, rot, opacity) {
  const t = (rot * Math.PI) / 180;
  const ox = X - ((w / 2) * Math.cos(t) - (h / 2) * Math.sin(t));
  const oy = Y - ((w / 2) * Math.sin(t) + (h / 2) * Math.cos(t));
  const p = toContent(v, ox, oy);
  page.drawImage(img, { x: p.x, y: p.y, width: w, height: h, rotate: degrees(rot + v.R), opacity });
}

/**
 * opts.watermark: { text | image: { bytes, type }, imageScale, size, opacity, rotation, color, layout: 'center'|'tile', indexes?: number[] }
 * opts.numbers:   { position, format, start, size, color, first? }  (first = zero-based page where numbering begins)
 */
export async function stampPdf(bytes, opts) {
  const doc = await loadDoc(bytes);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const pages = doc.getPages();
  const wm = opts.watermark ? { ...opts.watermark, size: Number(opts.watermark.size) || 48, rotation: Number(opts.watermark.rotation) || 0, opacity: Number(opts.watermark.opacity) || 0.2 } : null;
  const nm = opts.numbers ? { ...opts.numbers, start: Math.floor(Number(opts.numbers.start) || 0), size: Number(opts.numbers.size) || 10, first: Math.max(0, Math.floor(Number(opts.numbers.first) || 0)) } : null;
  let img = null;
  if (wm?.image) img = wm.image.type === 'png' ? await doc.embedPng(wm.image.bytes) : await doc.embedJpg(wm.image.bytes);
  const wmSet = wm?.indexes ? new Set(wm.indexes) : null;
  const numbered = nm ? Math.max(0, pages.length - nm.first) : 0;
  try {
    pages.forEach((page, i) => {
      const v = viewInfo(page);
      const W = v.Wd, H = v.Hd;
      if (wm && (wm.text || img) && (!wmSet || wmSet.has(i))) {
        const color = hexToRgb(wm.color);
        let bw, bh;
        if (img) { bw = W * (Number(wm.imageScale) || 0.4); bh = (bw * img.height) / img.width; }
        else { bw = bold.widthOfTextAtSize(wm.text, wm.size); bh = bold.heightAtSize(wm.size, { descender: false }); }
        const put = (X, Y) => (img
          ? drawCenteredImage(page, v, img, bw, bh, X, Y, wm.rotation, wm.opacity)
          : drawCenteredView(page, v, bold, wm.text, wm.size, X, Y, wm.rotation, color, wm.opacity));
        if (wm.layout === 'tile') {
          const sx = Math.max(40, bw * 1.5), sy = img ? Math.max(40, bh * 2) : wm.size * 5;
          let row = 0;
          for (let y = -H * 0.2; y < H * 1.2; y += sy, row++) {
            for (let x = -W * 0.2 + (row % 2 ? sx / 2 : 0); x < W * 1.2; x += sx) put(x, y);
          }
        } else put(W / 2, H / 2);
      }
      if (nm && i >= nm.first) {
        const label = nm.format
          .replaceAll('{n}', String(nm.start + (i - nm.first)))
          .replaceAll('{total}', String(numbered + nm.start - 1));
        const w = font.widthOfTextAtSize(label, nm.size);
        const [vert, horiz] = nm.position.split('-');
        const x = horiz === 'left' ? 36 : horiz === 'right' ? W - 36 - w : (W - w) / 2;
        const y = vert === 'top' ? H - 30 - nm.size : 30;
        const o = toContent(v, x, y);
        page.drawText(label, { x: o.x, y: o.y, size: nm.size, font, color: hexToRgb(nm.color || '#333333'), rotate: degrees(v.R) });
      }
    });
  } catch (e) {
    if (/WinAnsi|encode/i.test(String(e?.message))) {
      throw new Error('Watermark text can only use Latin letters, numbers and common symbols.');
    }
    throw e;
  }
  return doc.save();
}

const META_KEYS = { title: 'Title', author: 'Author', subject: 'Subject', keywords: 'Keywords', creator: 'Creator', producer: 'Producer' };

const safe = (fn, def = '') => { try { return fn() ?? def; } catch { return def; } };

export async function readMeta(bytes) {
  const d = await loadDoc(bytes);
  const iso = (x) => (x instanceof Date && !Number.isNaN(x.getTime()) ? x.toISOString() : '');
  let comments = 0, attachments = 0;
  for (const page of d.getPages()) {
    const annots = safe(() => page.node.Annots(), null);
    if (!annots) continue;
    for (let i = 0; i < annots.size(); i++) {
      const a = d.context.lookup(annots.get(i));
      const st = a instanceof PDFDict ? a.get(PDFName.of('Subtype')) : null;
      const name = st && st.decodeText ? st.decodeText() : '';
      if (name === 'FileAttachment') attachments++;
      else if (name && !['Link', 'Widget', 'Popup'].includes(name)) comments++;
    }
  }
  const names = safe(() => d.catalog.lookupMaybe(PDFName.of('Names'), PDFDict), null);
  const hasEmbedded = !!(names && names.get(PDFName.of('EmbeddedFiles')));
  const hasScripts = !!(names && names.get(PDFName.of('JavaScript'))) || d.catalog.has(PDFName.of('OpenAction')) || d.catalog.has(PDFName.of('AA'));
  return {
    title: safe(() => d.getTitle()), author: safe(() => d.getAuthor()), subject: safe(() => d.getSubject()),
    keywords: safe(() => d.getKeywords()), creator: safe(() => d.getCreator()), producer: safe(() => d.getProducer()),
    created: iso(safe(() => d.getCreationDate(), null)), modified: iso(safe(() => d.getModificationDate(), null)),
    pageCount: d.getPageCount(), hasXmp: d.catalog.has(PDFName.of('Metadata')),
    comments, attachments: attachments + (hasEmbedded ? 1 : 0), hasScripts,
  };
}

function sanitize(d, o) {
  const ctx = d.context;
  if (o.removeComments || o.removeAttachments) {
    for (const page of d.getPages()) {
      const annots = safe(() => page.node.Annots(), null);
      if (!annots) continue;
      const keep = [];
      for (let i = 0; i < annots.size(); i++) {
        const ref = annots.get(i), a = ctx.lookup(ref);
        const st = a instanceof PDFDict ? a.get(PDFName.of('Subtype')) : null;
        const name = st && st.decodeText ? st.decodeText() : '';
        const isAttach = name === 'FileAttachment';
        const isKeep = ['Link', 'Widget'].includes(name) || !name;
        if (isAttach ? !o.removeAttachments : isKeep || !o.removeComments) keep.push(ref);
      }
      page.node.set(PDFName.of('Annots'), ctx.obj(keep));
    }
  }
  const names = safe(() => d.catalog.lookupMaybe(PDFName.of('Names'), PDFDict), null);
  if (o.removeAttachments && names) names.delete(PDFName.of('EmbeddedFiles'));
  if (o.removeScripts) {
    if (names) names.delete(PDFName.of('JavaScript'));
    d.catalog.delete(PDFName.of('OpenAction'));
    d.catalog.delete(PDFName.of('AA'));
    d.getPages().forEach((p) => p.node.delete(PDFName.of('AA')));
  }
}

export async function writeMeta(bytes, fields, { strip = false, removeXmp = false, removeComments = false, removeAttachments = false, removeScripts = false } = {}) {
  const d = await loadDoc(bytes);
  const info = d.getInfoDict();
  if (strip) {
    info.keys().forEach((k) => info.delete(k));
    d.catalog.delete(PDFName.of('Metadata'));
  } else {
    for (const [k, key] of Object.entries(META_KEYS)) {
      const v = (fields[k] || '').trim();
      if (v) info.set(PDFName.of(key), PDFHexString.fromText(v));
      else info.delete(PDFName.of(key));
    }
    if (removeXmp) d.catalog.delete(PDFName.of('Metadata'));
  }
  sanitize(d, { removeComments, removeAttachments, removeScripts });
  return d.save();
}

/** Size of a page as displayed (crop box), in points, plus built-in rotation. */
export async function pageInfo(bytes, index) {
  const d = await loadDoc(bytes);
  const p = d.getPage(index);
  const cb = p.getCropBox();
  return { width: cb.width, height: cb.height, rotation: p.getRotation().angle };
}

/** Rebuild the document, replacing chosen pages with flat images. replacements: { [index]: { bytes, type } } */
export async function assembleWithImages(bytes, replacements) {
  const src = await loadDoc(bytes);
  const out = await newDoc();
  for (let i = 0; i < src.getPageCount(); i++) {
    const rep = replacements[i];
    if (!rep) {
      const [p] = await out.copyPages(src, [i]);
      out.addPage(p);
      continue;
    }
    const sp = src.getPage(i);
    const cb = sp.getCropBox();
    const swap = sp.getRotation().angle % 180 !== 0;
    const w = swap ? cb.height : cb.width, h = swap ? cb.width : cb.height;
    const img = rep.type === 'png' ? await out.embedPng(rep.bytes) : await out.embedJpg(rep.bytes);
    const page = out.addPage([w, h]);
    page.drawImage(img, { x: 0, y: 0, width: w, height: h });
  }
  return out.save();
}

/** place: { x, y, w } as fractions of the displayed page, measured from the top-left corner. Works on rotated pages. */
export async function placeSignature(bytes, pageIndexes, png, place) {
  const d = await loadDoc(bytes);
  const img = await d.embedPng(png);
  const ratio = img.height / img.width;
  for (const i of pageIndexes) {
    const p = d.getPage(i);
    const v = viewInfo(p);
    const w = place.w * v.Wd, h = w * ratio;
    const X = place.x * v.Wd;
    const Yup = v.Hd - place.y * v.Hd - h; // bottom-left corner of the signature, y up
    const o = toContent(v, X, Yup);
    p.drawImage(img, { x: o.x, y: o.y, width: w, height: h, rotate: degrees(v.R) });
  }
  return d.save();
}
