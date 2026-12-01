// SEO audit of the built site: titles, descriptions, canonicals, social images, structured data, headings and internal links.
import { readFileSync, existsSync } from 'node:fs';
import { startServer, launch, openPage } from './lib.mjs';

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://srsnapbox.com';
const { server, base } = await startServer(); const browser = await launch();
const urls = [...readFileSync('out/sitemap.xml', 'utf8').matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]);
const known = new Set(urls);
const exists = (p) => { const clean = p.split('#')[0].split('?')[0]; if (known.has(clean)) return true; const f = `out${clean}`; return existsSync(f) && !f.endsWith('/') ? true : existsSync(`${f}${f.endsWith('/') ? '' : '/'}index.html`) || existsSync(f.replace(/\/$/, '')); };
const titles = new Map(), descs = new Map(); const problems = [], warnings = [];
for (const url of urls) {
  const page = await openPage(browser, { width: 1280, height: 900 });
  await page.goto(base + url, { waitUntil: 'networkidle0' });
  const d = await page.evaluate(() => ({
    title: document.title, desc: document.querySelector('meta[name=description]')?.content || '', canon: [...document.querySelectorAll('link[rel=canonical]')].map((l) => l.href),
    ogImage: document.querySelector('meta[property="og:image"]')?.content || '', ogTitle: document.querySelector('meta[property="og:title"]')?.content || '',
    robots: document.querySelector('meta[name=robots]')?.content || '', lang: document.documentElement.lang, viewport: !!document.querySelector('meta[name=viewport]'),
    h1: [...document.querySelectorAll('h1')].map((h) => h.textContent.trim()), ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent),
    noAlt: [...document.querySelectorAll('img:not([alt])')].length, links: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
    words: (document.querySelector('main')?.innerText || '').split(/\s+/).length,
  }));
  const bad = (m) => problems.push(`${url}  ${m}`);
  if (d.title.length < 15 || d.title.length > 75) bad(`title length ${d.title.length}: "${d.title}"`);
  if (titles.has(d.title)) bad(`duplicate title with ${titles.get(d.title)}`); titles.set(d.title, url);
  if (d.desc.length < 50 || d.desc.length > 185) bad(`description length ${d.desc.length}`);
  if (descs.has(d.desc)) bad(`duplicate description with ${descs.get(d.desc)}`); descs.set(d.desc, url);
  if (d.canon.length !== 1 || d.canon[0] !== `${SITE}${url}`) bad(`canonical ${JSON.stringify(d.canon)} should be ${SITE}${url}`);
  if (!d.ogImage || !exists(new URL(d.ogImage, SITE).pathname)) bad(`og:image missing or file not found: ${d.ogImage}`);
  if (!d.ogTitle) bad('no og:title');
  if (/noindex/.test(d.robots)) bad('page is set to noindex');
  if (d.lang !== 'en') bad(`html lang is "${d.lang}"`); if (!d.viewport) bad('no viewport meta');
  if (d.h1.length !== 1 || d.h1[0].length < 3) bad(`h1 problem: ${JSON.stringify(d.h1)}`);
  for (const j of d.ld) { try { const o = JSON.parse(j); if (!o['@type'] && !Array.isArray(o)) bad('JSON-LD without @type'); } catch { bad('JSON-LD does not parse'); } }
  if (d.noAlt) bad(`${d.noAlt} image(s) without alt`);
  for (const l of d.links) { if (l.startsWith('/') && !l.startsWith('//') && !exists(l)) bad(`broken internal link ${l}`); }
  if (d.words < 250 && !['/404/'].includes(url)) warnings.push(`${url}  only ${d.words} words of main content`);
  await page.close();
}
console.log(`Checked ${urls.length} pages.`);
warnings.slice(0, 8).forEach((w) => console.log('warn ', w));
if (problems.length) { console.log(`\n${problems.length} problems:`); problems.slice(0, 40).forEach((p) => console.log(' -', p)); }
else console.log('SEO audit passed: unique titles and descriptions, correct canonicals, social images, valid structured data, no broken internal links.');
await browser.close(); server.close(); process.exit(problems.length ? 1 : 0);
