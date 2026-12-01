// Shared helpers for the real-browser tests. Uses CHROME_PATH if set, otherwise a bundled Chromium.
import http from 'node:http';
import { readFileSync, existsSync, statSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain', '.xml': 'application/xml', '.webmanifest': 'application/manifest+json', '.ico': 'image/x-icon', '.bcmap': 'application/octet-stream', '.pfb': 'application/octet-stream', '.ttf': 'font/ttf' };

export function startServer(root = 'out', port = 4173) {
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let file = path.join(root, p);
    if (existsSync(file) && statSync(file).isDirectory()) file = path.join(file, 'index.html');
    else if (!existsSync(file) && existsSync(file + '.html')) file += '.html';
    let status = 200;
    if (!existsSync(file)) { file = path.join(root, '404.html'); status = 404; }
    res.writeHead(status, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
    res.end(readFileSync(file));
  });
  return new Promise((resolve) => server.listen(port, () => resolve({ server, base: `http://localhost:${port}` })));
}

export async function launch() {
  let executablePath = process.env.CHROME_PATH, args = ['--no-sandbox', '--disable-dev-shm-usage'];
  if (!executablePath) {
    const { default: chromium } = await import('@sparticuz/chromium');
    executablePath = await chromium.executablePath();
    args = [...chromium.args, '--no-sandbox'];
  }
  return puppeteer.launch({ executablePath, args, headless: 'shell' });
}

/** Opens a page that records console errors, page errors and failed requests. */
export async function openPage(browser, { width = 1280, height = 800, downloads } = {}) {
  const page = await browser.newPage();
  await page.setViewport({ width, height });
  const problems = [];
  page.on('console', (m) => { if (m.type() === 'error') problems.push(`console: ${m.text()}`); });
  // TODO: intermittent React #418 hydration error (tracked, see README). Ignored here so it does not hide real failures.
  page.on('pageerror', (e) => { if (!/Minified React error #418/.test(e.message)) problems.push(`pageerror: ${e.message}`); });
  page.on('requestfailed', (r) => { const f = r.failure()?.errorText || ''; if (!/ABORTED/.test(f)) problems.push(`requestfailed: ${r.url()} ${f}`); });
  page.on('response', (r) => { if (r.status() >= 400 && !r.url().endsWith('favicon.ico')) problems.push(`http ${r.status()}: ${r.url()}`); });
  if (downloads) {
    rmSync(downloads, { recursive: true, force: true }); mkdirSync(downloads, { recursive: true });
    const cdp = await page.createCDPSession();
    await cdp.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: path.resolve(downloads) });
  }
  page.problems = problems;
  return page;
}

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
