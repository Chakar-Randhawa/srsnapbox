// Phase 1 features in a real browser: dark mode, samples, paste, drop anywhere, chaining, favourites, saved settings, compare.
import assert from 'node:assert/strict';
import { startServer, launch, openPage, sleep } from './lib.mjs';

const { server, base } = await startServer();
const browser = await launch();
const results = [];
const waitText = (p, t, timeout = 20000) => p.waitForFunction((x) => document.body.innerText.includes(x), { timeout }, t);
const click = async (p, re, tag = 'button') => { const ok = await p.evaluate((src, tag) => { const rx = new RegExp(src); const el = [...document.querySelectorAll(tag)].find((e) => rx.test(e.textContent.trim()) || rx.test(e.getAttribute('aria-label') || '')); if (!el) return false; el.scrollIntoView({ block: 'center' }); el.click(); return true; }, re.source, tag); assert.ok(ok, `no ${tag} matching ${re}`); };
const setValue = (page, sel, v) => page.$eval(sel, (e, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); }, v);
async function t(name, fn) {
  const page = await openPage(browser, { width: 1280, height: 900, downloads: 'e2e/downloads/phase1' });
  try { await fn(page); const bad = [...new Set(page.problems)]; if (bad.length) throw new Error(bad[0]); results.push(true); console.log('ok   ', name); }
  catch (e) { results.push(false); console.log('FAIL ', name, '-', String(e.message).split('\n')[0]); await page.screenshot({ path: `e2e/shots/fail-p1-${name.replace(/\W+/g, '-')}.png` }).catch(() => {}); }
  await page.close();
}
const go = (p, u) => p.goto(base + u, { waitUntil: 'networkidle0' });

await t('light is the default theme', async (p) => { await go(p, '/'); assert.notEqual(await p.evaluate(() => document.documentElement.dataset.theme), 'dark'); });
await t('dark mode toggle persists', async (p) => {
  await go(p, '/'); await click(p, /Switch to dark mode/);
  assert.equal(await p.evaluate(() => document.documentElement.dataset.theme), 'dark');
  const bg = await p.evaluate(() => getComputedStyle(document.body).backgroundColor); assert.ok(/rgb\((\d+), (\d+), (\d+)\)/.test(bg) && +bg.match(/\d+/)[0] < 30, `body bg ${bg}`);
  await p.reload({ waitUntil: 'networkidle0' });
  assert.equal(await p.evaluate(() => document.documentElement.dataset.theme), 'dark');
  await click(p, /Switch to light mode/); assert.notEqual(await p.evaluate(() => document.documentElement.dataset.theme), 'dark');
});
await t('sample file button works', async (p) => { await go(p, '/pdf-tools/merge/'); await waitText(p, 'Try a sample'); await click(p, /Try a sample/); await waitText(p, 'sample-document.pdf'); await waitText(p, '3 pages'); });
await t('paste an image from the clipboard', async (p) => {
  await go(p, '/image-tools/image-compressor/'); await p.waitForSelector('input[type=file]');
  await p.evaluate(async () => { const c = document.createElement('canvas'); c.width = 80; c.height = 60; c.getContext('2d').fillRect(0, 0, 80, 60); const blob = await new Promise((r) => c.toBlob(r, 'image/png')); const dt = new DataTransfer(); dt.items.add(new File([blob], 'pasted.png', { type: 'image/png' })); document.body.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true })); });
  await waitText(p, 'pasted.png');
});
await t('drop a file anywhere on the page', async (p) => {
  await go(p, '/image-tools/image-resizer/'); await p.waitForSelector('input[type=file]');
  await p.evaluate(async () => { const c = document.createElement('canvas'); c.width = 64; c.height = 48; c.getContext('2d').fillRect(0, 0, 64, 48); const blob = await new Promise((r) => c.toBlob(r, 'image/png')); const dt = new DataTransfer(); dt.items.add(new File([blob], 'dropped.png', { type: 'image/png' })); document.querySelector('h1').dispatchEvent(new DragEvent('drop', { dataTransfer: dt, bubbles: true, cancelable: true })); });
  await waitText(p, 'dropped.png');
});
await t('tool chaining: download then continue in another tool', async (p) => {
  await go(p, '/pdf-tools/organize/'); await click(p, /Try a sample/); await p.waitForSelector('button[aria-label="Rotate 90 degrees clockwise"]');
  await click(p, /^Save PDF$/);
  await waitText(p, 'Keep going with this file');
  await click(p, /^Compress PDF$/);
  await p.waitForFunction(() => location.pathname === '/pdf-tools/compress/', { timeout: 15000 });
  await waitText(p, 'sample-document-organized.pdf');
});
await t('favourites and recently used show on the home page', async (p) => {
  await go(p, '/image-tools/qr-code-generator/'); await click(p, /Save to favourites/); await waitText(p, 'Saved to favourites');
  await go(p, '/'); await waitText(p, 'Your favourites'); await waitText(p, 'QR Code Generator');
});
await t('settings are remembered', async (p) => {
  await go(p, '/image-tools/image-compressor/'); await click(p, /Try a sample/); await p.waitForSelector('#q');
  await setValue(p, '#q', '55'); await sleep(200);
  await p.reload({ waitUntil: 'networkidle0' }); await click(p, /Try a sample/); await p.waitForSelector('#q');
  await sleep(300); assert.equal(await p.$eval('#q', (e) => e.value), '55');
});
await t('before and after comparison opens and closes', async (p) => {
  await go(p, '/image-tools/image-compressor/'); await click(p, /Try a sample/); await p.waitForFunction(() => [...document.querySelectorAll('button')].some((b) => /^Compress \(1\)$/.test(b.textContent.trim())), { timeout: 15000 });
  await click(p, /^Compress \(1\)$/); await p.waitForFunction(() => [...document.querySelectorAll('button')].some((b) => b.textContent.trim() === 'Compare'), { timeout: 20000 });
  await click(p, /^Compare$/); await p.waitForSelector('[role=dialog] input[type=range]'); await p.keyboard.press('Escape'); await sleep(200); assert.equal((await p.$$('[role=dialog]')).length, 0);
});
await t('dark mode screens have no unreadable white panels', async (p) => {
  await p.evaluateOnNewDocument(() => localStorage.setItem('snap-theme', 'dark'));
  await go(p, '/pdf-tools/stamp/'); await click(p, /Try a sample/); await p.waitForSelector('#wt');
  const whites = await p.evaluate(() => [...document.querySelectorAll('.panel, .field, .btn:not(.btn-primary)')].filter((e) => { const m = getComputedStyle(e).backgroundColor.match(/\d+/g); return m && +m[0] > 235 && +m[1] > 235 && +m[2] > 235 && +(m[3] ?? 1) !== 0; }).length);
  assert.equal(whites, 0, `${whites} elements are still white in dark mode`);
});

await browser.close(); server.close();
const failed = results.filter((r) => !r).length;
console.log(failed ? `\n${failed} of ${results.length} Phase 1 checks FAILED` : `\nAll ${results.length} Phase 1 checks passed`);
process.exit(failed ? 1 : 0);
