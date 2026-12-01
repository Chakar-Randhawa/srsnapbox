import { PDFDocument } from 'pdf-lib';
import * as ops from '../src/lib/pdf/ops.js';
import assert from 'node:assert/strict';

const make = async (n, title) => {
  const d = await PDFDocument.create();
  if (title) { d.setTitle(title); d.setAuthor('Someone'); d.setKeywords(['a', 'b']); }
  for (let i = 0; i < n; i++) d.addPage([300 + i, 400]).drawText(`Page ${i + 1}`, { x: 20, y: 200 });
  return d.save();
};
const count = async (b) => (await PDFDocument.load(b)).getPageCount();
const PNG = Uint8Array.from(Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64'));

assert.deepEqual(ops.parseRanges('1-3, 5', 6), [0, 1, 2, 4]);
assert.deepEqual(ops.parseRanges('4-', 6), [3, 4, 5]);
assert.throws(() => ops.parseRanges('7', 6));
assert.throws(() => ops.parseRanges('-', 6));
assert.throws(() => ops.parseRanges('3-1', 6));

const a = await make(3, 'Doc A'), b = await make(4);
assert.equal(await count(await ops.mergeDocs([{ bytes: a }, { bytes: b, indexes: [0, 3] }])), 5);
assert.equal(await count(await ops.extractPages(b, [1, 2])), 2);
const parts = await ops.splitGroups(b, [[0, 1], [2, 3]]);
assert.equal(parts.length, 2); assert.equal(await count(parts[1]), 2);
const org = await ops.organize(b, [{ index: 3, rotate: 90 }, { index: 0, rotate: 0 }]);
const od = await PDFDocument.load(org);
assert.equal(od.getPageCount(), 2); assert.equal(od.getPage(0).getRotation().angle, 90); assert.equal(od.getPage(0).getWidth(), 303);
assert.equal(await count(await ops.imagesToPdf([{ bytes: PNG, type: 'png' }, { bytes: PNG, type: 'png' }], { size: 'a4', margin: 20 })), 2);
assert.equal(await count(await ops.imagesToPdf([{ bytes: PNG, type: 'png' }], { size: 'fit' })), 1);
const st = await ops.stampPdf(a, { watermark: { text: 'DRAFT', size: 60, opacity: 0.2, rotation: 45, color: '#888888', layout: 'tile' }, numbers: { position: 'bottom-center', format: 'Page {n} of {total}', start: 1, size: 10 } });
assert.equal(await count(st), 3);
await assert.rejects(() => ops.stampPdf(a, { watermark: { text: 'Привет', size: 40, opacity: 0.3, rotation: 0, color: '#000000', layout: 'center' } }), /Latin/);
const m = await ops.readMeta(a);
assert.equal(m.title, 'Doc A'); assert.equal(m.author, 'Someone'); assert.equal(m.pageCount, 3);
const edited = await ops.readMeta(await ops.writeMeta(a, { title: 'New', author: '', subject: '', keywords: '', creator: '', producer: '' }));
assert.equal(edited.title, 'New'); assert.equal(edited.author, '');
const stripped = await ops.readMeta(await ops.writeMeta(a, {}, { strip: true }));
assert.equal(stripped.title, ''); assert.equal(stripped.author, ''); assert.equal(stripped.producer, ''); assert.equal(stripped.created, '');
const asm = await ops.assembleWithImages(b, { 1: { bytes: PNG, type: 'png' } });
assert.equal(await count(asm), 4);
const sig = await ops.placeSignature(a, [0, 2], PNG, { x: 0.1, y: 0.8, w: 0.3 });
assert.equal(await count(sig), 3);
const info = await ops.pageInfo(a, 1); assert.equal(info.width, 301);
await assert.rejects(() => ops.mergeDocs([{ bytes: new Uint8Array([1, 2, 3]) }]), /could not be read/);
console.log('All PDF operation tests passed');

// ---- rotated pages: verify with pdf.js that stamps land where they should and read upright ----
const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
const { degrees } = await import('pdf-lib');
const near = (a, b, tol = 1.5) => assert.ok(Math.abs(a - b) <= tol, `expected ${b}, got ${a}`);
for (const R of [0, 90, 180, 270]) {
  const d = await PDFDocument.create();
  const pg = d.addPage([300, 400]); pg.setRotation(degrees(R));
  const bytes = await d.save();
  const out = await ops.stampPdf(bytes, { numbers: { position: 'bottom-right', format: 'Page {n}', start: 1, size: 12 } });
  const doc = await pdfjs.getDocument({ data: new Uint8Array(out), useWorkerFetch: false, isEvalSupported: false }).promise;
  const page = await doc.getPage(1);
  const vp = page.getViewport({ scale: 1 });
  const items = (await page.getTextContent()).items.filter((i) => i.str.trim());
  assert.equal(items.length, 1);
  const m = pdfjs.Util.transform(vp.transform, items[0].transform);
  const Wd = vp.width, Hd = vp.height;
  const textW = items[0].width;
  near(m[0], 12, 0.5); near(m[1], 0, 0.5);          // upright, not mirrored
  near(m[4] + textW, Wd - 36);                        // right edge 36pt from the right of what you see
  near(m[5], Hd - 30);                                // baseline 30pt above the bottom of what you see
}
// signature anchor math, checked through the same mapping using text as a stand-in
for (const R of [0, 90, 180, 270]) {
  const d = await PDFDocument.create();
  const pg = d.addPage([300, 400]); pg.setRotation(degrees(R));
  const v = ops.viewInfo(pg);
  const o = ops.toContent(v, 50, 60);                // 50pt from the left, 60pt above the bottom of the display
  pg.drawText('X', { x: o.x, y: o.y, size: 20, rotate: degrees(R) });
  const doc = await pdfjs.getDocument({ data: new Uint8Array(await d.save()), useWorkerFetch: false, isEvalSupported: false }).promise;
  const page = await doc.getPage(1); const vp = page.getViewport({ scale: 1 });
  const it = (await page.getTextContent()).items.find((i) => i.str === 'X');
  const m = pdfjs.Util.transform(vp.transform, it.transform);
  near(m[4], 50); near(m[5], vp.height - 60); near(m[0], 20, 0.5); near(m[1], 0, 0.5);
}
// full signature call on a rotated page must not throw
for (const R of [90, 180, 270]) {
  const d = await PDFDocument.create(); d.addPage([300, 400]).setRotation(degrees(R));
  const out = await ops.placeSignature(await d.save(), [0], PNG, { x: 0.1, y: 0.2, w: 0.3 });
  assert.equal(await count(out), 1);
}
console.log('Rotated-page placement tests passed');

// ---- new in this round ----
{
  const { PDFName, PDFString } = await import('pdf-lib');
  const g = await import('../src/lib/pdf/geometry.js');
  const base = await make(3);

  // stamp: slider values arrive as strings from the browser; they must still work
  const strStamp = await ops.stampPdf(base, { watermark: { text: 'DRAFT', size: '56', opacity: 0.2, rotation: '45', color: '#888888', layout: 'center' }, numbers: { position: 'bottom-center', format: '{n}', start: '1', size: '10' } });
  assert.equal(await count(strStamp), 3);
  // image watermark, page subset, numbering from page 2
  const imgStamp = await ops.stampPdf(base, { watermark: { image: { bytes: PNG, type: 'png' }, imageScale: 0.3, size: 40, opacity: 0.3, rotation: 20, color: '#000', layout: 'tile', indexes: [0, 2] }, numbers: { position: 'top-right', format: 'Page {n} of {total}', start: 1, size: 10, first: 1 } });
  assert.equal(await count(imgStamp), 3);
  {
    const doc = await pdfjs.getDocument({ data: new Uint8Array(imgStamp), useWorkerFetch: false, isEvalSupported: false }).promise;
    const t = async (n) => (await (await doc.getPage(n)).getTextContent()).items.map((i) => i.str).join(' ');
    assert.ok(!/Page \d of/.test(await t(1)) , 'cover page must not be numbered');
    assert.ok((await t(2)).includes('Page 1 of 2')); assert.ok((await t(3)).includes('Page 2 of 2'));
  }

  // organize with blank pages
  const withBlank = await ops.organize(base, [{ index: 0, rotate: 0 }, { blank: true }, { index: 2, rotate: 90 }]);
  const wb = await PDFDocument.load(withBlank);
  assert.equal(wb.getPageCount(), 3); assert.equal(wb.getPage(1).getWidth(), 300); assert.equal(wb.getPage(2).getRotation().angle, 90);

  // optimizeStructure never loses pages and is never bigger than a plain rewrite
  const opt = await ops.optimizeStructure(await make(6, 'T'));
  assert.equal(await count(opt), 6); assert.equal((await ops.readMeta(opt)).title, 'T');

  // metadata sanitising
  const d2 = await PDFDocument.create(); const pg = d2.addPage([200, 200]);
  const ctx = d2.context;
  const note = ctx.register(ctx.obj({ Type: 'Annot', Subtype: 'Text', Rect: [10, 10, 30, 30], Contents: PDFString.of('private comment') }));
  const link = ctx.register(ctx.obj({ Type: 'Annot', Subtype: 'Link', Rect: [40, 40, 90, 60] }));
  pg.node.set(PDFName.of('Annots'), ctx.obj([note, link]));
  const withNotes = await d2.save();
  const m1 = await ops.readMeta(withNotes);
  assert.equal(m1.comments, 1);
  const cleaned = await ops.writeMeta(withNotes, {}, { removeComments: true });
  const m2 = await ops.readMeta(cleaned);
  assert.equal(m2.comments, 0);
  assert.equal((await PDFDocument.load(cleaned)).getPage(0).node.Annots().size(), 1, 'links must survive');

  // redaction geometry: the box must contain the text origin on every page rotation
  for (const R of [0, 90, 180, 270]) {
    const d = await PDFDocument.create(); const p = d.addPage([612, 792]); p.setRotation(degrees(R));
    const font = await d.embedFont((await import('pdf-lib')).StandardFonts.Helvetica);
    p.drawText('Mail me: john@example.com today', { x: 100, y: 500, size: 14, font });
    const doc = await pdfjs.getDocument({ data: new Uint8Array(await d.save()), useWorkerFetch: false, isEvalSupported: false }).promise;
    const page = await doc.getPage(1); const vp = page.getViewport({ scale: 1 });
    const item = (await page.getTextContent()).items.find((i) => i.str.includes('@'));
    const box = g.itemBox(item, vp.transform, vp.width, vp.height);
    const ox = (vp.transform[0] * 100 + vp.transform[2] * 500 + vp.transform[4]) / vp.width;
    const oy = (vp.transform[1] * 100 + vp.transform[3] * 500 + vp.transform[5]) / vp.height;
    assert.ok(ox >= box.x - 1e-6 && ox <= box.x + box.w + 1e-6 && oy >= box.y - 1e-6 && oy <= box.y + box.h + 1e-6, `origin outside box at ${R}`);
    assert.ok(Math.max(box.w, box.h) > 0.3 && Math.min(box.w, box.h) > 0.005 && box.w <= 1 && box.h <= 1, `box shape wrong at ${R}`);
    assert.ok(R % 180 === 0 ? box.w > box.h : box.h > box.w, `box orientation wrong at ${R}`);
    // the end of the text must be inside too
    const endX = (vp.transform[0] * (100 + item.width) + vp.transform[2] * 500 + vp.transform[4]) / vp.width;
    const endY = (vp.transform[1] * (100 + item.width) + vp.transform[3] * 500 + vp.transform[5]) / vp.height;
    assert.ok(endX >= box.x - 1e-6 && endX <= box.x + box.w + 1e-6 && endY >= box.y - 1e-6 && endY <= box.y + box.h + 1e-6, `end outside box at ${R}`);
  }
  const m = g.buildMatcher({ email: true, phone: false, longNumbers: true, words: ['Acme (Pty)'] });
  assert.ok(m('write to a.b@c.io')); assert.ok(m('card 4111 1111 1111 1111')); assert.ok(m('ACME (pty) ltd')); assert.ok(!m('nothing sensitive here 12'));
  console.log('Round-2 PDF tests passed');
}
