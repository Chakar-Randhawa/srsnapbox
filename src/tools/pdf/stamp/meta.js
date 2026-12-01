export default {
  slug: 'stamp', icon: 'stamp', title: 'Watermark and Page Numbers', short: 'Add a text watermark and page numbers in one pass, with a real preview.',
  description: 'Add a text watermark and page numbers to a PDF in one step. Control size, opacity, angle and position, preview the result, no upload.',
  keywords: ['add watermark to pdf', 'pdf page numbers', 'number pdf pages', 'pdf stamp'],
  sections: [
    { h: 'Watermark and numbering together', p: [
      'Both jobs mark every page, and they are often needed together: a draft that must say DRAFT and carry page numbers for review. This tool does both in one pass, and either can be turned off.',
      'The watermark can be a single centred stamp or a repeated pattern across the page. Size, opacity, angle and colour are adjustable. A pale grey at 20% opacity stays readable without hiding the text beneath.' ] },
    { h: 'Page numbers', p: [
      'Choose a corner or the centre of the top or bottom edge, a format (1, Page 1, Page 1 of 10 or 1 / 10) and the number to start from. Starting from a different number helps when the PDF is one chapter of a longer document.' ] },
    { h: 'Preview from the real output', p: [
      'After you apply, the tool opens the generated PDF and shows its first page, so the preview is the output itself rather than an approximation. If it is not right, change a setting and apply again.' ] },
    { h: 'Limits', p: [
      'Watermark text uses the standard Helvetica font, which covers Latin letters, numbers and common symbols. Text in other scripts is not supported and the tool says so.',
      'The watermark is drawn on top of the page content. It is a visible mark, not a security feature: anyone with a PDF editor can remove it.',
      'Processing is local. The file is not uploaded.' ] },
  ],
  faq: [
    { q: 'Can I use my own logo as a watermark?', a: 'Yes. Choose the Logo or image tab, upload a PNG, JPG or WebP file, and set its width, opacity and angle. A PNG with a transparent background looks best.' },
    { q: 'Can I number only some pages?', a: 'You can choose the page where numbering starts, for example page 2 to leave a cover unnumbered, and the watermark can be limited to a page range. Numbers always continue to the last page.' },
    { q: 'Can the watermark be removed afterwards?', a: 'Yes, by someone with a PDF editor. It is a visible mark, not protection.' },
  ],
};
