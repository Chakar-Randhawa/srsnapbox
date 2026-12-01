// Accessibility audit with axe-core on key pages, in light and dark mode. Reports serious and critical issues.
import { createRequire } from 'node:module';
import { startServer, launch, openPage } from './lib.mjs';
const require = createRequire(import.meta.url);
const axePath = require.resolve('axe-core/axe.min.js');
const { server, base } = await startServer(); const browser = await launch();
const pages = process.argv.slice(2).length ? process.argv.slice(2) : ['/', '/tools/', '/pdf-tools/', '/pdf-tools/merge/', '/pdf-tools/stamp/', '/image-tools/image-compressor/', '/image-tools/qr-code-generator/', '/image-tools/photo-editor/', '/about/', '/privacy-policy/'];
let total = 0;
for (const mode of ['light', 'dark']) for (const url of pages) {
  const page = await openPage(browser, { width: 1280, height: 900 });
  if (mode === 'dark') await page.evaluateOnNewDocument(() => localStorage.setItem('snap-theme', 'dark'));
  await page.goto(base + url, { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 1500));
  await page.addScriptTag({ path: axePath });
  const res = await page.evaluate(async () => (await window.axe.run(document, { resultTypes: ['violations'] })).violations.filter((v) => ['serious', 'critical'].includes(v.impact)).map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length, sample: v.nodes.slice(0, 2).map((n) => `${n.target.join(' ')} :: ${(n.any[0]?.message || n.failureSummary || '').slice(0, 110)}`) })));
  for (const v of res) { total++; console.log(`[${mode}] ${url} ${v.id} (${v.impact}, ${v.n}x)\n     ${v.sample.join('\n     ')}`); }
  await page.close();
}
console.log(total ? `\n${total} serious accessibility issues` : '\nNo serious accessibility issues');
await browser.close(); server.close();
