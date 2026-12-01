// Verifies the privacy claim: while tools process real files and text, no request carries data or leaves the site.
import assert from 'node:assert/strict';
import { writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { startServer, launch, openPage, sleep } from './lib.mjs';
import * as fx from './fixtures.mjs';

const { server, base } = await startServer(); const browser = await launch();
const dir = 'e2e/tmp'; mkdirSync(dir, { recursive: true });
const put = (n, b) => { const p = path.resolve(dir, n); writeFileSync(p, b); return p; };
const A = put('secret-contract.pdf', await fx.textPdf(3)), J = put('private-photo.jpg', fx.withExif(fx.gradientJpeg(800, 600)));
const click = async (p, re) => { const ok = await p.evaluate((src) => { const rx = new RegExp(src); const el = [...document.querySelectorAll('button')].find((e) => rx.test(e.textContent.trim())); if (!el) return false; el.scrollIntoView({ block: 'center' }); el.click(); return true; }, re.source); assert.ok(ok, `no button ${re}`); };
const setValue = (p, sel, v) => p.$eval(sel, (e, v) => { const proto = e instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(proto, 'value').set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); }, v);
const waitBtn = (p, t) => p.waitForFunction((x) => [...document.querySelectorAll('button')].some((b) => b.textContent.trim().startsWith(x) && !b.disabled), { timeout: 30000 }, t);

let failed = 0, total = 0;
async function check(name, url, act) {
  total++;
  const page = await openPage(browser, { width: 1280, height: 900, downloads: 'e2e/downloads/privacy' });
  const seen = [];
  page.on('request', (r) => /^(blob|data):/.test(r.url()) ? null : seen.push({ method: r.method(), url: r.url(), body: r.postData() || '' }));
  await page.goto(base + url, { waitUntil: 'networkidle0' });
  const before = seen.length;
  await act(page); await sleep(800);
  const during = seen.slice(before);
  const bad = seen.filter((r) => r.method !== 'GET' || r.body || !r.url.startsWith(base) || /secret-contract|private-photo|jane\.doe|SECRET-TEXT/i.test(decodeURIComponent(r.url)));
  const ok = bad.length === 0;
  if (!ok) failed++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name} (${during.length} requests while working, all to this site and none carrying data)`.replace(/ \(.*\)$/, ok ? ` (${during.length} requests while working, all GET to this site)` : ''));
  bad.slice(0, 3).forEach((r) => console.log('      ', r.method, r.url.slice(0, 120), r.body.slice(0, 60)));
  await page.close();
}
await check('merge PDFs', '/pdf-tools/merge/', async (p) => { const i = await p.waitForSelector('input[type=file]'); await i.uploadFile(A, A); await p.waitForFunction(() => document.body.innerText.includes('6 pages in the result')); await click(p, /Merge and download/); await sleep(1500); });
await check('redact PDF and find emails', '/pdf-tools/redact/', async (p) => { const i = await p.waitForSelector('input[type=file]'); await i.uploadFile(A); await p.waitForSelector('#fw'); await click(p, /Find and mark/); await p.waitForFunction(() => document.body.innerText.includes('Marked 1 match')); await click(p, /Redact and download/); await sleep(2500); });
await check('compress an image', '/image-tools/image-compressor/', async (p) => { const i = await p.waitForSelector('input[type=file]'); await i.uploadFile(J); await waitBtn(p, 'Compress (1)'); await click(p, /^Compress \(1\)$/); await waitBtn(p, 'Download'); });
await check('read and remove photo location', '/image-tools/exif-viewer-remover/', async (p) => { const i = await p.waitForSelector('input[type=file]'); await i.uploadFile(J); await p.waitForFunction(() => document.body.innerText.includes('This photo contains a GPS location')); await click(p, /Create clean copy/); await p.waitForFunction(() => document.body.innerText.includes('Clean copy:')); });
await check('hash text and a token', '/dev-tools/hash-generator/', async (p) => { await p.waitForSelector('#h-in'); await setValue(p, '#h-in', 'SECRET-TEXT 123'); await sleep(600); });
await check('format JSON with secrets', '/dev-tools/json-formatter/', async (p) => { await p.waitForSelector('#jin'); await setValue(p, '#jin', '{"apiKey":"SECRET-TEXT","user":"jane.doe@example.com"}'); await sleep(600); });
await check('decode a JWT', '/dev-tools/jwt-decoder/', async (p) => { await p.waitForSelector('#jwt'); await setValue(p, '#jwt', 'eyJhbGciOiJIUzI1NiJ9.eyJzZWNyZXQiOiJTRUNSRVQtVEVYVCJ9.abc'); await sleep(600); });
console.log(failed ? `\n${failed} of ${total} privacy checks FAILED` : `\nAll ${total} privacy checks passed: no file or text left the browser.`);
await browser.close(); server.close(); process.exit(failed ? 1 : 0);
