export default {
  sections: [
    { h: 'Why people convert PDF pages to images', p: [
      'Many places accept images but not PDFs: social posts, slide decks, website editors, chat apps and some application forms. Converting the page you need to PNG or JPG lets you drop it in directly.',
      'Designers and teachers pull a single page out of a document to use as a figure. A scanned certificate becomes an image for an online profile. A one-page flyer becomes a picture that can be sent in a messaging app that previews images but not documents.',
      'Converting is also a quick way to see exactly how a page renders. If a PDF shows differently in two viewers, the image you get here is what a standards-based renderer draws.' ] },
    { h: 'Choosing settings for the job', p: [
      'For sharing on screen, 110 to 150 dpi is enough and keeps files small. For text that must stay crisp when zoomed, use 200 dpi. For anything that will be printed, 300 dpi matches the usual print standard, but each page becomes a large image, so only convert the pages you need.',
      'Format matters as much as resolution. Text, tables and line art look best in PNG because it has no compression artefacts. Photographs and scans compress far better as JPG with little visible loss. WebP is smaller than both at similar quality and works in current browsers, but a few older tools and some email clients cannot open it.',
      'The pixel size of an image is the page size in inches multiplied by the dpi. An A4 page at 150 dpi comes out at about 1240 by 1754 pixels, and at 300 dpi at about 2480 by 3508.' ] },
    { h: 'What happens under the hood', p: [
      'The tool asks the pdf.js engine to draw the page onto an in-memory canvas at the scale you chose, fills the background white, and then asks your browser to encode the canvas as PNG, JPG or WebP. Because your own browser does the encoding, results can differ very slightly between browsers, which is normal.',
      'Memory is the limiting factor. Each canvas is freed as soon as its image is encoded so long documents do not pile up. Pages that would exceed roughly 16 megapixels are scaled down, which protects phones and low-memory laptops from crashing.',
      'Several pages are packed into a ZIP, named with zero-padded numbers so they sort correctly in any file manager.' ] },
    { h: 'Common problems and how to fix them', p: [
      'Text is blurry: raise the dpi or use PNG. Small print needs at least 200 dpi to stay readable when the image is viewed at full size.',
      'The ZIP is much larger than the PDF: images store every pixel, while a PDF stores text as compact instructions. Use JPG or WebP, or lower the dpi.',
      'A page is blank or missing graphics: the file may use a feature the renderer does not draw. Compare with another viewer, and tell us about the case from the contact page.',
      'Colours look slightly different: PNG and WebP keep the colours the renderer produced, while JPG compression can shift subtle gradients. For exact colours use PNG.' ] },
    { h: 'Privacy', p: [
      'Pages of private documents never leave the tab. No upload happens, so there is no server copy, and the images exist only as downloads on your device.' ] },
    { h: 'Using the images afterwards', p: [
      'Image file names carry the original document name and a three-digit page number, so a folder of results stays in order in any file manager. Rename them if you plan to upload them to a website, and prefer short, lowercase names without spaces for the web.',
      'If you plan to place the images in a slide deck or document, 150 dpi is usually sharper than the screen can show. If the file becomes too heavy, convert again at 110 dpi or choose JPG.',
      'You can also go the other way. After editing images in a photo app, rebuild them into a document with the Image to PDF tool. Keep in mind that a PDF rebuilt from images no longer has selectable text.' ] },
  ],
  faq: [
    { q: 'Can I get the images inside the PDF at their original size?', a: 'This tool renders whole pages. It does not extract embedded pictures individually.' },
    { q: 'Why is the maximum about 16 megapixels?', a: 'Browsers limit canvas memory, and larger images can crash a tab. Pages beyond that are scaled down automatically.' },
    { q: 'Can I convert only one page?', a: 'Yes. Type the page number in the pages field and you will download a single image.' },
  ],
};
