// Browser flows for the ten developer and text tools.
import assert from 'node:assert/strict';
import { startServer, launch, openPage, sleep } from './lib.mjs';

const { server, base } = await startServer();
const browser = await launch();
const results = [];
const setValue = (p, sel, v) => p.$eval(sel, (e, v) => { const proto = e instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(proto, 'value').set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); }, v);
const waitText = (p, t, timeout = 15000) => p.waitForFunction((x) => document.body.innerText.includes(x), { timeout }, t);
const click = async (p, re, tag = 'button') => { const ok = await p.evaluate((src, tag) => { const rx = new RegExp(src); const el = [...document.querySelectorAll(tag)].find((e) => rx.test(e.textContent.trim()) || rx.test(e.getAttribute('aria-label') || '')); if (!el) return false; el.scrollIntoView({ block: 'center' }); el.click(); return true; }, re.source, tag); assert.ok(ok, `no ${tag} matching ${re}`); };
const text = (p, sel) => p.$eval(sel, (e) => (e.value ?? e.textContent).trim());
async function t(name, url, fn) {
  const page = await openPage(browser, { width: 1280, height: 900 });
  try { await page.goto(base + url, { waitUntil: 'networkidle0' }); await fn(page); const bad = [...new Set(page.problems)]; if (bad.length) throw new Error(bad[0]); results.push(true); console.log('ok   ', name); }
  catch (e) { results.push(false); console.log('FAIL ', name, '-', String(e.message).split('\n')[0]); await page.screenshot({ path: `e2e/shots/fail-dev-${name.replace(/\W+/g, '-')}.png` }).catch(() => {}); }
  await page.close();
}

await t('json formatter finds, explains and repairs mistakes', '/dev-tools/json-formatter/', async (p) => {
  await p.waitForSelector('#jin'); await setValue(p, '#jin', '{\n  "a": 1,\n  "b": }');
  await waitText(p, 'Invalid JSON, line 3, column 8'); await waitText(p, 'A value was expected');
  await setValue(p, '#jin', "{ // note\n a: 'x',\n}"); await waitText(p, 'Invalid JSON'); await click(p, /Fix common mistakes/);
  await waitText(p, 'Valid JSON'); await waitText(p, 'Repaired:'); assert.match(await text(p, 'textarea[aria-label="Formatted JSON"]'), /"a": "x"/);
});
await t('base64 text round trip with accents', '/dev-tools/base64-tool/', async (p) => {
  await p.waitForSelector('#b-in'); await setValue(p, '#b-in', 'héllo ✓'); await sleep(200);
  assert.equal(await text(p, '#b-out'), 'aMOpbGxvIOKckw==');
  await click(p, /^Swap$/); await sleep(200); assert.equal(await text(p, '#b-out'), 'héllo ✓');
});
await t('password generator and strength checker', '/dev-tools/password-generator/', async (p) => {
  await p.waitForSelector('[data-testid=password]'); await sleep(300);
  const a = await text(p, '[data-testid=password]'); assert.equal(a.length, 18); assert.ok(/[a-z]/.test(a) && /[A-Z]/.test(a) && /\d/.test(a));
  await click(p, /Generate a new password/); await sleep(200); assert.notEqual(await text(p, '[data-testid=password]'), a);
  await p.type('input[aria-label="Password to check"]', 'password'); await waitText(p, 'Very weak'); await waitText(p, 'most commonly used');
});
await t('hash generator matches known values and compares', '/dev-tools/hash-generator/', async (p) => {
  await p.waitForSelector('#h-in'); await setValue(p, '#h-in', 'abc'); await sleep(400);
  assert.equal(await text(p, '[data-testid="hash-MD5"]'), '900150983cd24fb0d6963f7d28e17f72');
  assert.equal(await text(p, '[data-testid="hash-SHA-256"]'), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  await setValue(p, '#cmp', 'BA7816BF8F01CFEA414140DE5DAE2223B00361A396177A9CB410FF61F20015AD'); await waitText(p, 'It matches the SHA-256');
});
await t('jwt decoder reads claims and verifies the secret', '/dev-tools/jwt-decoder/', async (p) => {
  await p.waitForSelector('#jwt'); await click(p, /^Sample$/); await waitText(p, 'Signature');
  assert.match(await text(p, '[data-testid=jwt-payload]'), /John Doe/); await waitText(p, 'No expiry claim');
  await p.waitForSelector('#sec'); await setValue(p, '#sec', 'your-256-bit-secret'); await p.waitForSelector('[data-testid=jwt-valid]');
  await setValue(p, '#sec', 'wrong'); await waitText(p, 'does not match this secret');
});
await t('regex tester matches and survives a runaway pattern', '/dev-tools/regex-tester/', async (p) => {
  await p.waitForSelector('#pat'); await setValue(p, '#rt', 'a1 b22 c333'); await setValue(p, '#pat', '\\d+');
  await waitText(p, '3 matches'); assert.equal(await p.$$eval('[data-testid=highlight] mark', (m) => m.length), 3);
  await setValue(p, '#pat', '(?<n>[a-z])(\\d)'); await waitText(p, 'n=a'); await setValue(p, '#rep', '$2$1'); await p.waitForFunction(() => document.querySelector('textarea[aria-label="Result after replacing"]')?.value === '1a 2b2 3c33', { timeout: 8000 });
  await setValue(p, '#rt', 'a'.repeat(34) + '!'); await setValue(p, '#pat', '(a+)+$'); await waitText(p, 'took too long', 8000);
  await setValue(p, '#pat', 'a+'); await waitText(p, '1 match'); // the page is still responsive afterwards
});
await t('text diff marks changes', '/dev-tools/text-diff/', async (p) => {
  await p.waitForSelector('#da'); await click(p, /^Sample$/); await p.waitForSelector('[data-testid=diff]');
  assert.ok(await p.$$eval('[data-testid=diff] mark', (m) => m.length) >= 3); await waitText(p, 'Added lines');
  await setValue(p, '#db', await text(p, '#da')); await waitText(p, 'The two texts are the same');
});
await t('word counter', '/dev-tools/word-counter/', async (p) => {
  await p.waitForSelector('#wc'); await setValue(p, '#wc', 'Hello world. This is a test, isn\'t it?'); await sleep(200);
  const stats = await p.$$eval('[aria-live=polite] > div', (d) => Object.fromEntries(d.map((x) => [x.children[0].textContent, x.children[1].textContent])));
  assert.equal(stats.Words, '8'); assert.equal(stats.Sentences, '2'); assert.equal(stats.Characters, '38');
});
await t('case converter', '/dev-tools/case-converter/', async (p) => {
  await p.waitForSelector('#ci'); await setValue(p, '#ci', 'hello big World'); await click(p, /^camelCase$/); assert.equal(await text(p, '[data-testid=case-out]'), 'helloBigWorld');
  await click(p, /^snake_case$/); assert.equal(await text(p, '[data-testid=case-out]'), 'hello_big_world'); await click(p, /^Title Case$/); assert.equal(await text(p, '[data-testid=case-out]'), 'Hello Big World');
});
await t('timestamp converter both ways', '/dev-tools/timestamp-converter/', async (p) => {
  await p.waitForSelector('#ts'); await waitText(p, 'Now, Unix seconds'); const now = +(await text(p, '[data-testid=now-s]')); assert.ok(Math.abs(now - Date.now() / 1000) < 5);
  await setValue(p, '#ts', '1700000000'); await waitText(p, '2023-11-14T22:13:20.000Z');
  await p.select('#tz', 'Asia/Karachi'); await setValue(p, '#dt', '2024-01-16T04:30'); await p.waitForSelector('[data-testid=from-local]');
  assert.equal(await text(p, '[data-testid=from-local]'), '1705361400');
});

await browser.close(); server.close();
const failed = results.filter((r) => !r).length;
console.log(failed ? `\n${failed} of ${results.length} developer tool flows FAILED` : `\nAll ${results.length} developer tool flows passed`);
process.exit(failed ? 1 : 0);
