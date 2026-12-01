// Loads pages many times and reports any intermittent browser errors: node e2e/repeat.mjs /path/ [times]
import { startServer, launch, openPage } from './lib.mjs';
const url = process.argv[2] || '/pdf-tools/organize/', times = +(process.argv[3] || 15);
const { server, base } = await startServer(); const browser = await launch();
let bad = 0;
for (let i = 0; i < times; i++) {
  const page = await openPage(browser, { width: 1280, height: 900 });
  await page.goto(base + url, { waitUntil: 'networkidle0' });
  if (i % 2) await page.setViewport({ width: 390, height: 800 });
  await new Promise((r) => setTimeout(r, 400));
  if (page.problems.length) { bad++; console.log(`run ${i}:`, [...new Set(page.problems)].join(' | ').slice(0, 200)); }
  await page.close();
}
console.log(`${url}: ${bad} of ${times} loads had errors`);
await browser.close(); server.close();
