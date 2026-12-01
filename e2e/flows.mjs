// End-to-end flows: every tool is driven in a real browser with real files, then the downloaded result is checked.
import { writeFileSync, mkdirSync, readdirSync, readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { PDFDocument } from 'pdf-lib';
import JSZip from 'jszip';
import jpeg from 'jpeg-js';
import { startServer, launch, openPage, sleep } from './lib.mjs';
import * as fx from './fixtures.mjs';
import { parseExif } from '../src/lib/image/pure.js';

const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
const { server, base } = await startServer();
const browser = await launch();
const FIX = 'e2e/tmp'; mkdirSync(FIX, { recursive: true });
const put = (name, buf) => { const p = path.resolve(FIX, name); writeFileSync(p, buf); return p; };
const only = process.argv[2];

const pdfText = async (bytes, n = 1) => { const doc = await pdfjs.getDocument({ data: new Uint8Array(bytes), useWorkerFetch: false, isEvalSupported: false }).promise; const pg = await doc.getPage(n); return (await pg.getTextContent()).items.map((i) => i.str).join(' '); };
const click = async (page, re, { tag = 'button', nth = 0 } = {}) => {
  const ok = await page.evaluate((src, tag, nth) => { const rx = new RegExp(src); const els = [...document.querySelectorAll(tag)].filter((e) => rx.test(e.textContent.trim()) || rx.test(e.getAttribute('aria-label') || '')); const el = els[nth]; if (!el) return false; el.scrollIntoView({ block: 'center' }); el.click(); return true; }, re.source, tag, nth);
  assert.ok(ok, `no <${tag}> matching ${re}`);
};
const upload = async (page, ...files) => { const input = await page.waitForSelector('input[type=file]', { timeout: 20000 }); await input.uploadFile(...files); };
const waitFile = async (dir, rx, timeout = 40000) => { const t0 = Date.now(); while (Date.now() - t0 < timeout) { const f = existsSync(dir) ? readdirSync(dir).find((n) => rx.test(n) && !n.endsWith('.crdownload')) : null; if (f) { await sleep(150); return readFileSync(path.join(dir, f)); } await sleep(150); } throw new Error(`no download matching ${rx} in ${dir}: [${existsSync(dir) ? readdirSync(dir) : ''}]`); };
const setValue = (page, sel, v) => page.$eval(sel, (e, v) => { const proto = e instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(proto, 'value').set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); }, v);
const waitBtn = (page, text, timeout = 30000) => page.waitForFunction((t) => [...document.querySelectorAll('button')].some((b) => b.textContent.trim().startsWith(t) && !b.disabled), { timeout }, text);
const waitText = (page, text, timeout = 30000) => page.waitForFunction((t) => document.body.innerText.includes(t), { timeout }, text);
const drag = async (page, sel, [x0, y0], [x1, y1]) => { const b = await (await page.$(sel)).boundingBox(); await page.mouse.move(b.x + b.width * x0, b.y + b.height * y0); await page.mouse.down(); await page.mouse.move(b.x + b.width * ((x0 + x1) / 2), b.y + b.height * ((y0 + y1) / 2), { steps: 6 }); await page.mouse.move(b.x + b.width * x1, b.y + b.height * y1, { steps: 6 }); await page.mouse.up(); };
const dims = (buf) => { if (buf[0] === 0x89) return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) }; const j = jpeg.decode(buf, { useTArray: true }); return { w: j.width, h: j.height }; };

const results = [];
async function flow(name, url, fn) {
  if (only && !name.includes(only)) return;
  const dir = path.resolve('e2e/downloads', name.replace(/\W+/g, '-'));
  const page = await openPage(browser, { width: 1280, height: 900, downloads: dir });
  try {
    await page.goto(base + url, { waitUntil: 'networkidle0', timeout: 45000 });
    await fn(page, dir);
    const issues = [...new Set(page.problems)];
    if (issues.length) throw new Error(`browser reported: ${issues.slice(0, 3).join(' | ')}`);
    results.push([name, true]); console.log(`ok    ${name}`);
  } catch (e) { results.push([name, false]); console.log(`FAIL  ${name}\n      ${String(e.message).split('\n')[0]}`); try { await page.screenshot({ path: `e2e/shots/fail-${name.replace(/\W+/g, '-')}.png` }); const t = await page.$eval('section[aria-label$="workspace"]', (e) => e.innerText.replace(/\s+/g, ' ').slice(0, 500)); console.log('      page says:', t); } catch {} }
  await page.close();
}

const A = put('a.pdf', await fx.textPdf(3)), B = put('b.pdf', await fx.textPdf(2, { email: false, title: 'Other' }));
const J = put('photo.jpg', fx.gradientJpeg(900, 600)), P = put('logo.png', fx.gradientPng(600, 400)), G = put('geo.jpg', fx.withExif(fx.gradientJpeg(800, 600)));

await flow('pdf merge', '/pdf-tools/merge/', async (p, d) => { await upload(p, A, B); await waitText(p, '5 pages in the result'); await click(p, /Merge and download/); const out = await waitFile(d, /merged\.pdf/); assert.equal((await PDFDocument.load(out)).getPageCount(), 5); });
await flow('pdf split', '/pdf-tools/split/', async (p, d) => { await upload(p, A); await p.waitForSelector('#mode'); await p.select('#mode', 'each'); await click(p, /Split and download/); const zip = await JSZip.loadAsync(await waitFile(d, /\.zip$/)); assert.equal(Object.keys(zip.files).length, 3); });
await flow('pdf organize', '/pdf-tools/organize/', async (p, d) => { await upload(p, A); await p.waitForSelector('button[aria-label="Rotate 90 degrees clockwise"]'); await click(p, /Rotate 90 degrees clockwise/); await click(p, /Insert a blank page/); await click(p, /Save PDF/); const doc = await PDFDocument.load(await waitFile(d, /organized\.pdf/)); assert.equal(doc.getPageCount(), 4); assert.equal(doc.getPage(0).getRotation().angle, 90); });
await flow('pdf to image', '/pdf-tools/pdf-to-image/', async (p, d) => { await upload(p, A); await p.waitForSelector('#pg'); await p.type('#pg', '1'); await click(p, /Convert and download/); const out = await waitFile(d, /\.png$/); assert.equal(out[1], 0x50); assert.ok(dims(out).w > 600); });
await flow('image to pdf', '/pdf-tools/image-to-pdf/', async (p, d) => { await upload(p, J, P); await waitText(p, 'Create PDF (2 pages)'); await click(p, /Create PDF/); assert.equal((await PDFDocument.load(await waitFile(d, /images\.pdf/))).getPageCount(), 2); });
await flow('pdf compress', '/pdf-tools/compress/', async (p, d) => { const big = put('big.pdf', await fx.imagePdf(2)); await upload(p, big); await p.waitForSelector('#ps'); await p.select('#ps', 'strong'); await click(p, /^Compress$/); await waitText(p, ' became '); await waitBtn(p, 'Download compressed PDF'); await click(p, /Download compressed PDF/); const out = await waitFile(d, /compressed\.pdf/); assert.ok(out.length < readFileSync(big).length, 'compressed file should be smaller'); assert.equal((await PDFDocument.load(out)).getPageCount(), 2); });
await flow('pdf sign', '/pdf-tools/sign/', async (p, d) => { await upload(p, A); await p.waitForSelector('canvas[aria-label="Signature drawing area"]'); await drag(p, 'canvas[aria-label="Signature drawing area"]', [0.15, 0.6], [0.8, 0.3]); await click(p, /Use this signature/); await p.waitForSelector('img[alt^="Signature"]'); await click(p, /Sign and download/); const out = await waitFile(d, /signed\.pdf/); assert.ok(out.length > readFileSync(A).length); assert.equal((await PDFDocument.load(out)).getPageCount(), 3); });
await flow('pdf stamp', '/pdf-tools/stamp/', async (p, d) => { await upload(p, A); await p.waitForSelector('#wt'); await p.evaluate(() => [...document.querySelectorAll('label')].find((l) => /Page numbers/.test(l.textContent))?.querySelector('input')?.click()); await p.waitForSelector('#nfp'); await click(p, /Apply and preview/); await p.waitForSelector('img[alt="Page with the stamps applied"]'); await click(p, /Download PDF/); const out = await waitFile(d, /stamped\.pdf/); const t = await pdfText(out, 2); assert.ok(/CONFIDENTIAL/.test(t), `watermark missing: ${t}`); assert.ok(/Page 2 of 3/.test(t), `number missing: ${t}`); });
await flow('pdf redact finds email', '/pdf-tools/redact/', async (p, d) => { await upload(p, A); await p.waitForSelector('#fw'); await click(p, /Find and mark/); await waitText(p, 'Marked 1 match'); await click(p, /Redact and download/); const out = await waitFile(d, /redacted\.pdf/); const t = await pdfText(out, 1); assert.ok(!/jane\.doe|example\.com/.test(t), `text still present: ${t}`); assert.ok(/Page 2/.test(await pdfText(out, 2)), 'untouched pages keep their text'); });
await flow('pdf metadata strip', '/pdf-tools/metadata/', async (p, d) => { await upload(p, A); await waitText(p, 'Last modified'); assert.equal(await p.$eval('#author', (e) => e.value), 'Jane Doe'); await click(p, /Remove all metadata/); const doc = await PDFDocument.load(await waitFile(d, /clean\.pdf/), { updateMetadata: false }); assert.equal(doc.getAuthor() || '', ''); assert.equal(doc.getTitle() || '', ''); });
await flow('image compressor', '/image-tools/image-compressor/', async (p, d) => { await upload(p, J); await waitText(p, 'Compress (1)'); await click(p, /^Compress \(1\)$/); await waitBtn(p, 'Download'); await click(p, /^Download$/); const out = await waitFile(d, /compressed\.jpg/); assert.equal(out[0], 0xff); assert.ok(out.length < readFileSync(J).length); });
await flow('image resizer', '/image-tools/image-resizer/', async (p, d) => { await upload(p, J); await p.waitForSelector('#w'); await setValue(p, '#w', '300'); await click(p, /^Resize \(1\)$/); await waitBtn(p, 'Download'); await click(p, /^Download$/); const out = await waitFile(d, /\.jpg$/); assert.deepEqual(dims(out), { w: 300, h: 200 }); });
await flow('image cropper', '/image-tools/image-cropper/', async (p, d) => { await upload(p, J); await p.waitForSelector('img[alt="Image to crop"]'); await drag(p, 'img[alt="Image to crop"]', [0.1, 0.1], [0.6, 0.7]); await waitText(p, 'Width px'); await click(p, /Crop and download/); const out = await waitFile(d, /cropped\.jpg/); const s = dims(out); assert.ok(Math.abs(s.w - 450) < 12 && Math.abs(s.h - 360) < 12, `cropped size ${s.w}x${s.h}`); });
await flow('image converter', '/image-tools/image-converter/', async (p, d) => { await upload(p, P); await p.waitForSelector('#tf'); await p.select('#tf', 'jpg'); await click(p, /^Convert \(1\)$/); await waitText(p, 'px'); await click(p, /^Download$/); const out = await waitFile(d, /logo\.jpg/); assert.equal(out[0], 0xff); });
await flow('exif viewer and remover', '/image-tools/exif-viewer-remover/', async (p, d) => { await upload(p, G); await waitText(p, 'This photo contains a GPS location'); await waitText(p, 'Canon'); await click(p, /Create clean copy/); await waitText(p, 'Clean copy:'); await click(p, /Download .*-clean/); const out = await waitFile(d, /clean\.jpg/); assert.equal(parseExif(new Uint8Array(out)), null, 'EXIF must be gone'); });
await flow('color palette', '/image-tools/color-palette-extractor/', async (p) => { await upload(p, P); await p.waitForSelector('button[aria-label^="Copy #"]'); assert.ok((await p.$$('button[aria-label^="Copy #"]')).length >= 4); });
await flow('qr code', '/image-tools/qr-code-generator/', async (p, d) => { await p.waitForSelector('#qt'); await p.click('#qt', { clickCount: 3 }); await p.type('#qt', 'https://srsnapbox.com/héllo'); await p.waitForSelector('canvas[aria-label="Generated QR code"]'); await click(p, /Download PNG/); const out = await waitFile(d, /qr-code\.png/); assert.equal(out[1], 0x50); await click(p, /Download SVG/); assert.ok((await waitFile(d, /\.svg$/)).toString().includes('<svg')); });
await flow('favicon generator', '/image-tools/favicon-generator/', async (p, d) => { await upload(p, P); await waitBtn(p, 'Download favicon pack'); await click(p, /Download favicon pack/); const zip = await JSZip.loadAsync(await waitFile(d, /favicons\.zip/)); for (const n of ['favicon.ico', 'apple-touch-icon.png', 'android-chrome-512x512.png', 'site.webmanifest']) assert.ok(zip.files[n], `${n} missing`); const ico = await zip.files['favicon.ico'].async('nodebuffer'); assert.equal(ico.readUInt16LE(4), 3); });
await flow('blur and pixelate', '/image-tools/blur-pixelate-image/', async (p, d) => { await upload(p, J); await p.waitForSelector('canvas'); await drag(p, 'canvas', [0.3, 0.3], [0.6, 0.6]); await waitText(p, '1 area hidden'); await click(p, /Download image/); const out = await waitFile(d, /hidden\.png/); assert.deepEqual(dims(out), { w: 900, h: 600 }); });
await flow('photo editor', '/image-tools/photo-editor/', async (p, d) => { await upload(p, J); await p.waitForSelector('canvas'); await click(p, /Rotate right/); await sleep(300); await click(p, /^Download$/); const out = await waitFile(d, /edited\.jpg/); assert.deepEqual(dims(out), { w: 600, h: 900 }); });

await browser.close(); server.close();
const failed = results.filter((r) => !r[1]).length;
console.log(failed ? `\n${failed} of ${results.length} flows FAILED` : `\nAll ${results.length} flows passed`);
process.exit(failed ? 1 : 0);
