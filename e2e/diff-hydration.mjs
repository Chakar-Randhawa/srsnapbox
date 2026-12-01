import { startServer, launch, openPage } from './lib.mjs';
const { server, base } = await startServer(); const browser = await launch();
const norm = (s) => s.replace(/\s+/g, ' ').replace(/></g, '>\n<');
let found = 0;
for (let i = 0; i < 250 && found < 2; i++) {
  const page = await openPage(browser, { width: 1280, height: 900 });
  await page.evaluateOnNewDocument(() => { document.addEventListener('DOMContentLoaded', () => { window.__early = document.body.innerHTML; }); });
  await page.goto(base + '/about/', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 300));
  if (page.problems.some((p) => /418/.test(p))) {
    found++;
    const [early, late] = await page.evaluate(() => [window.__early, document.body.innerHTML]);
    const a = norm(early).split('\n'), b = norm(late).split('\n');
    let k = 0; while (k < a.length && k < b.length && a[k] === b[k]) k++;
    console.log(`run ${i}: first difference at line ${k} of ${a.length}/${b.length}`);
    console.log('  server:', a.slice(k, k + 3).join(' ').slice(0, 400));
    console.log('  client:', b.slice(k, k + 3).join(' ').slice(0, 400));
  }
  await page.close();
}
console.log('done, found', found);
await browser.close(); server.close();
