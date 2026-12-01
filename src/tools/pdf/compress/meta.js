export default {
  slug: 'compress', icon: 'compress', title: 'Compress PDF', short: 'Shrink large PDFs with a clear before-and-after size and an honest trade-off.',
  description: 'Compress PDF files in your browser. Choose a strength, see the exact size before and after, and keep your original. No upload, no account.',
  keywords: ['compress pdf', 'reduce pdf size', 'shrink pdf', 'pdf compressor offline'],
  sections: [
    { h: 'Two methods, with the trade-off stated', p: [
      'Shrink images re-renders every page as a compressed picture and rebuilds the PDF from those pictures. It gives large reductions on scans and image-heavy files, but the text in the result is part of the picture, so it can no longer be selected, searched or copied. Pick it for documents you only need to read, send or print.',
      'Optimize structure rewrites the internal layout of the file without touching content. Text, fonts and image quality stay exactly the same. The saving is usually small, and for files that were already well built it can be nothing. Pick it when you must keep text selectable.' ] },
    { h: 'Choosing a strength', p: [
      'Strong uses 100 dpi and heavier JPEG compression for the smallest file. Balanced (140 dpi) is a sensible default for sharing. Light (190 dpi) keeps small print crisp and saves less.',
      'The result panel shows the exact size before and after. If the new file is not smaller, the tool says so and does not offer the download, so you never replace a good file with a worse one by accident.' ] },
    { h: 'Why file size is what it is', p: [
      'A PDF made of scanned pages is a stack of large photographs, and the photographs are almost all of the file. Lowering their resolution is the only change that matters. A PDF made from a word processor is mostly text and fonts, which are already small, so compression has little to remove.',
      'Embedded fonts and unused objects account for the rest. They are what the structure method can trim.' ] },
    { h: 'Privacy and limits', p: [
      'Compression runs on your device using the pdf.js renderer and pdf-lib. Your file is not uploaded. Large files take time because each page is rendered; a progress line shows where it is.',
      'Password-protected files must be unlocked first. Form fields and links are lost in image mode because pages become pictures.' ] },
  ],
  faq: [
    { q: 'Why is my PDF still large?', a: 'If it is mostly text, there is little to shrink. If it is mostly images, use Shrink images with Strong.' },
    { q: 'Will text stay selectable?', a: 'Only with Optimize structure. Shrink images turns pages into pictures.' },
    { q: 'Can the result be bigger than the original?', a: 'It can, especially with Optimize structure on a well-built file. The tool tells you when that happens.' },
  ],
};
