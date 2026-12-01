import { launch, openPage } from './lib.mjs';
const url = process.argv[2], times = +(process.argv[3] || 30);
const browser = await launch(); let bad = 0; const msgs = new Set();
for (let i = 0; i < times; i++) {
  const page = await openPage(browser, { width: 1280, height: 900 });
  const texts = [];
  page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) texts.push(m.text()); });
  await page.goto('http://localhost:3010' + url, { waitUntil: 'networkidle0', timeout: 60000 });
  await new Promise((r) => setTimeout(r, 500));
  const hyd = texts.filter((t) => /hydrat|didn't match|418/i.test(t));
  if (hyd.length) { bad++; hyd.forEach((t) => msgs.add(t.slice(0, 1200))); }
  await page.close();
}
console.log(`${bad} of ${times} loads had hydration messages`); [...msgs].slice(0, 2).forEach((m) => console.log('\n---\n' + m));
await browser.close();
