export default {
  slug: 'pdf-to-image', icon: 'toimage', title: 'PDF to Image', short: 'Turn PDF pages into PNG, JPG or WebP at the resolution you choose.',
  description: 'Convert PDF pages to PNG, JPG or WebP images at 72 to 300 dpi. Choose pages, download a ZIP. Runs in your browser with no upload.',
  keywords: ['pdf to jpg', 'pdf to png', 'pdf to image', 'convert pdf to webp'],
  sections: [
    { h: 'Choosing format and resolution', p: [
      'PNG is lossless, so it is the right choice for text, diagrams and screenshots where sharp edges matter. JPG is smaller and suits photographs and scanned pages. WebP is usually smallest of all and is supported by every current browser.',
      'Resolution is measured in dots per inch. 72 dpi matches a screen at 100% zoom and gives small files. 150 dpi is a good default for sharing and reading. 300 dpi is the usual target for printing, and produces large images, so use it only when you need it.' ] },
    { h: 'Converting only what you need', p: [
      'Leave the pages field empty to convert the whole document, or type pages such as 2-4, 9. One page downloads as a single image; several pages are packed into a ZIP with names like report-page-001.png so they sort correctly.',
      'A progress line shows which page is being rendered, which is helpful on long documents.' ] },
    { h: 'How the conversion works', p: [
      'Each page is drawn onto a canvas by the pdf.js rendering engine, then encoded by your browser as an image. All of it happens on your device, so the PDF is not uploaded, and no resolution limit is imposed by a server.',
      'The only limit is browser memory. If a page would produce an image larger than about 16 megapixels, it is scaled down automatically so the browser does not crash. That covers a full A4 page at 300 dpi, which is about 8.7 megapixels.' ] },
    { h: 'Troubleshooting', p: [
      'If text looks fuzzy, raise the resolution or switch to PNG. JPG compression adds softness around small text.',
      'If a page appears blank, the PDF may use features the renderer cannot draw. Try another page to confirm, and compare against how the file looks in your PDF viewer.',
      'Password-protected files must be unlocked first.' ] },
  ],
  faq: [
    { q: 'Which format should I pick?', a: 'PNG for text and diagrams, JPG for photographs, WebP when file size matters most.' },
    { q: 'Is there a page limit?', a: 'No fixed limit. Long documents take longer, and the progress line shows where it is.' },
    { q: 'Are the images transparent?', a: 'No. Pages are rendered on a white background.' },
  ],
};
