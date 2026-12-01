// Opens every page of the built site on desktop and phone sizes and reports anything broken.
import { readFileSync, mkdirSync } from 'node:fs';
import { startServer, launch, openPage } from './lib.mjs';

const { server, base } = await startServer();
const browser = await launch();
const urls = [...readFileSync('out/sitemap.xml', 'utf8').matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]);
urls.push('/does-not-exist/');
mkdirSync('e2e/shots', { recursive: true });
let bad = 0;
for (const [label, size] of [['desktop', { width: 1280, height: 800 }], ['phone', { width: 390, height: 800 }]]) {
  for (const url of urls) {
    const page = await openPage(browser, size);
    try {
      await page.goto(base + url, { waitUntil: 'networkidle0', timeout: 45000 });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (overflow > 1) page.problems.push(`horizontal overflow of ${overflow}px`);
      const h1 = await page.$$eval('h1', (e) => e.length);
      if (url !== '/does-not-exist/' && h1 !== 1) page.problems.push(`expected one h1, found ${h1}`);
    } catch (e) { page.problems.push(`navigation: ${e.message}`); }
    if (url === '/does-not-exist/') page.problems = page.problems.filter((x) => !/404/.test(x));
    if (page.problems.length) { bad++; console.log(`FAIL [${label}] ${url}\n  - ${[...new Set(page.problems)].slice(0, 6).join('\n  - ')}`); }
    await page.close();
  }
}
console.log(bad ? `${bad} page checks failed` : `All ${urls.length * 2} page checks passed (${urls.length} pages x desktop and phone)`);
await browser.close(); server.close();
process.exit(bad ? 1 : 0);
