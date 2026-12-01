import { copyFileSync, cpSync, mkdirSync, existsSync } from 'node:fs';
const lib = 'node_modules/pdfjs-dist';
if (existsSync(`${lib}/legacy/build/pdf.worker.min.mjs`)) {
  mkdirSync('public/workers', { recursive: true });
  copyFileSync(`${lib}/legacy/build/pdf.worker.min.mjs`, 'public/workers/pdf.worker.min.mjs');
  // Font and character-map data pdf.js needs to draw PDFs that do not embed their own fonts (including Chinese, Japanese, Korean).
  mkdirSync('public/pdfjs', { recursive: true });
  cpSync(`${lib}/cmaps`, 'public/pdfjs/cmaps', { recursive: true });
  cpSync(`${lib}/standard_fonts`, 'public/pdfjs/standard_fonts', { recursive: true });
  console.log('pdf.js worker, cmaps and standard fonts copied to public/');
}
