export default {
  slug: 'split', icon: 'split', title: 'Split PDF', short: 'Pick pages visually, or split by range, every N pages, or page by page.',
  description: 'Split a PDF online for free. Select pages from thumbnails, split by custom ranges, every N pages, or into single pages. Runs in your browser, no upload.',
  keywords: ['split pdf', 'extract pdf pages', 'separate pdf pages', 'pdf splitter'],
  sections: [
    { h: 'Four ways to split a PDF', p: [
      'Keep the pages I select: click thumbnails to highlight the pages you want and download them as one new PDF. This is the fastest way to pull a few pages out of a long document.',
      'Custom ranges: type ranges separated by commas, such as 1-3, 4-6, 9. Each range becomes its own file, and the files arrive together in a ZIP.',
      'Every N pages: useful for scanned batches, for example a stack of two-page forms scanned as one file. Choose 2 and each form becomes its own PDF.',
      'Every page as its own file: one PDF per page, delivered as a ZIP.' ] },
    { h: 'Seeing before splitting', p: [
      'Page thumbnails load as soon as you open the file, so you are choosing by looking at pages rather than by guessing page numbers. On long documents thumbnails appear a few at a time so the page stays responsive.',
      'The selected pages are highlighted and counted. Select all and Clear are there for the common cases of "everything except a few pages" and starting over.' ] },
    { h: 'Privacy and how it works', p: [
      'The PDF is opened locally. Pages are copied into new documents by the pdf-lib library without being re-rendered, so nothing is lost and nothing is uploaded. Closing the tab discards everything.' ] },
    { h: 'Troubleshooting', p: [
      'If a range is rejected, the message names the part that is wrong, for example a page number beyond the end of the document. Page numbers start at 1.',
      'Splitting is limited to 300 output files at once to protect your browser from running out of memory. For a very long document with "every page", split it in two halves first.',
      'Password-protected files must be unlocked before splitting.' ] },
  ],
  faq: [
    { q: 'Will the split pages look identical to the originals?', a: 'Yes. Pages are copied without re-encoding, so fonts, images and layout are unchanged.' },
    { q: 'What do I get when a split makes several files?', a: 'A ZIP archive with the files named in order, for example report-part1.pdf, report-part2.pdf.' },
    { q: 'Can I extract a single page?', a: 'Yes. Select that page in the thumbnails and download it.' },
  ],
};
