// Saves screenshots for visual review: node e2e/shots.mjs [light|dark]
import { mkdirSync } from 'node:fs';
import { startServer, launch, openPage, sleep } from './lib.mjs';
const mode = process.argv[2] || 'light';
const { server, base } = await startServer();
const browser = await launch();
mkdirSync('e2e/shots', { recursive: true });
const prep = async (page) => { if (mode === 'dark') await page.evaluateOnNewDocument(() => localStorage.setItem('snap-theme', 'dark')); };
const shot = async (name, url, { width = 1280, height = 800, full = false, act } = {}) => {
  const page = await openPage(browser, { width, height }); await prep(page);
  await page.goto(base + url, { waitUntil: 'networkidle0' });
  await sleep(1400);
  if (act) await act(page);
  await page.screenshot({ path: `e2e/shots/${mode}-${name}.png`, fullPage: full });
  await page.close();
};
await shot('home', '/');
await shot('home-full', '/', { full: true, act: async (p) => { await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } window.scrollTo(0, 0); }); await sleep(800); } });
await shot('mega', '/', { act: async (p) => { await p.hover('nav button'); await sleep(500); } });
await shot('tool-merge', '/pdf-tools/merge/', { full: false });
await shot('tool-qr', '/image-tools/qr-code-generator/', { act: async (p) => { await p.type('#qt', 'example.com'); await sleep(400); } });
await shot('phone-home', '/', { width: 390, height: 844 });
await shot('phone-drawer', '/', { width: 390, height: 844, act: async (p) => { await p.click('button[aria-label="Open menu"]'); await sleep(500); } });
console.log('saved');
await browser.close(); server.close();
