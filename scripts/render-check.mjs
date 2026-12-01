// Renders the first screen of every tool on the server to catch crashes at load time.
// Run: npm run test:render   (needs devDependency esbuild)
import { build } from 'esbuild';
import { createRequire } from 'node:module';
import { readdirSync, existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
const require = createRequire(import.meta.url);
const React = require('react');
const { renderToString } = require('react-dom/server');
mkdirSync('node_modules/.render-tmp', { recursive: true });
let failed = 0, total = 0;
for (const cat of ['pdf', 'image', 'dev']) {
  for (const slug of readdirSync(`src/tools/${cat}`)) {
    const file = `src/tools/${cat}/${slug}/Tool.jsx`;
    if (!existsSync(file)) continue;
    total++;
    const out = path.resolve(`node_modules/.render-tmp/${cat}-${slug}.cjs`);
    await build({
      entryPoints: [file], bundle: true, platform: 'node', format: 'cjs', outfile: out, jsx: 'automatic', logLevel: 'silent',
      alias: { '@': path.resolve('src') }, external: ['react', 'react-dom', 'react/jsx-runtime', 'pdf-lib', 'pdfjs-dist', 'jszip'],
      loader: { '.js': 'jsx' },
    });
    try {
      const mod = require(out);
      const html = renderToString(React.createElement(mod.default));
      if (html.length < 50) throw new Error('rendered nothing');
      console.log('ok  ', `${cat}/${slug}`, html.length);
    } catch (e) { failed++; console.log('FAIL', `${cat}/${slug}`, '-', e.message); }
  }
}
console.log(failed ? `${failed} of ${total} tools failed to render` : `All ${total} tools render`);
process.exit(failed ? 1 : 0);
