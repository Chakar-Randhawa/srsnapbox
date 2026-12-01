// Counts the words each tool page will show (workspace text excluded). Run: npm run count:words
const pdf = ['merge', 'split', 'organize', 'compress', 'pdf-to-image', 'image-to-pdf', 'sign', 'stamp', 'redact', 'metadata'];
const dev = ['json-formatter', 'base64-tool', 'password-generator', 'hash-generator', 'jwt-decoder', 'regex-tester', 'text-diff', 'word-counter', 'case-converter', 'timestamp-converter'];
const img = ['image-compressor', 'image-resizer', 'image-cropper', 'image-converter', 'exif-viewer-remover', 'color-palette-extractor', 'qr-code-generator', 'favicon-generator', 'blur-pixelate-image', 'photo-editor'];
const words = (s) => s.trim().split(/\s+/).length;
let ok = true;
for (const slug of [...pdf, ...img, ...dev]) {
  const dir = pdf.includes(slug) ? 'pdf' : dev.includes(slug) ? 'dev' : 'image';
  const meta = (await import(`../src/tools/${dir}/${slug}/meta.js`)).default;
  const more = (await import(`../src/tools/${dir}/${slug}/more.js`)).default;
  const sections = [...meta.sections, ...more.sections], faq = [...meta.faq, ...more.faq];
  const n = sections.reduce((a, s) => a + words(s.h) + s.p.reduce((b, p) => b + words(p), 0), 0) + faq.reduce((a, f) => a + words(f.q) + words(f.a), 0);
  console.log(String(n).padStart(5), slug);
  if (n < 1000) ok = false;
}
console.log(ok ? 'All tools are at 1000+ words' : 'Some tools are under 1000 words');
