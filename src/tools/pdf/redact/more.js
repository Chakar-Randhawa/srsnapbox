export default {
  sections: [
    { h: 'What people redact, and why it matters', p: [
      'Typical targets are personal identifiers such as national ID numbers, bank account and card numbers, home addresses, phone numbers, signatures, names of minors and medical details. Businesses redact prices and client names before sharing a contract template, and lawyers redact privileged passages before disclosure.',
      'Getting it wrong has real consequences. Documents released with black bars that could be removed by copying the text beneath them have exposed names and confidential figures in news stories and court filings. The point of redaction is that the information is gone, not that it is hard to see.' ] },
    { h: 'How to redact properly', p: [
      'Work page by page. Drag over each thing to remove and cover it completely, with a small margin around the text. Partially covered letters at the edge of a box can sometimes still be read, so draw boxes slightly larger than the text.',
      'Redact every occurrence. A name that appears in a heading, in the body and in a footer needs three boxes. Move through all pages rather than stopping after the obvious ones, and check headers, footers, captions and tables.',
      'Use Undo last box when a box lands in the wrong place, and use the counter to confirm you have marked what you expect before downloading.' ] },
    { h: 'How the removal is done', p: [
      'Every page with at least one box is drawn to an image at about 170 dpi, the boxes are painted into the pixels in solid black, and the image replaces the page in a rebuilt PDF. Underlying text, vector shapes and hidden layers on that page are not carried into the new page, because the page now consists of a single picture.',
      'Pages without boxes are copied as they were, so the document keeps selectable text wherever you did not need to redact. The trade-off is that redacted pages become images, which means their remaining text cannot be searched or selected and the file can be larger than the original.' ] },
    { h: 'Verify before you share', p: [
      'Open the downloaded file and look at it yourself. Try to select text under the boxes; there should be none. Use your viewer\'s search for a word you redacted. It should not be found on the redacted pages.',
      'Also check the places this tool does not edit: document properties, bookmarks, comments and attached files from the original may contain the same information. Use the PDF Metadata Cleaner for properties and check the others in your viewer.',
      'Keep the original in a safe place. Redaction is permanent in the output file, so you will need the original if you ever need the unredacted version.' ] },
    { h: 'Common problems and how to fix them', p: [
      'Drawing scrolls the page on a phone: draw with a single finger inside the page area. The drawing area blocks scrolling, so scroll by touching outside the page.',
      'A box is slightly misaligned: boxes are placed by position on the preview, so zoom does not matter. Undo it and redraw it a little larger.',
      'The output is large: pages with boxes are stored as 170 dpi images. Run the result through Compress PDF if it is too large to send.',
      'Colours or fine detail changed on redacted pages: those pages were redrawn as JPEG images, so very fine detail may soften slightly while remaining legible.' ] },
    { h: 'Finding sensitive text automatically', p: [
      `On long documents, hunting for every email address by eye is slow and easy to get wrong. Find text automatically searches the text layer of the PDF for email addresses, phone numbers, long numbers such as card, ID and account numbers, and any words or names you type, and marks every match on every page for you.`,
      `Each box covers the whole line fragment that contains a match, which errs on the side of hiding too much rather than too little. Review the pages afterwards. You can remove a single box with Undo last box, empty a page with Clear this page, and draw extra boxes by hand for anything the search could not know about, such as a signature or a photo.`,
      `Automatic search only works when the PDF has a real text layer. Scanned pages are pictures, so nothing can be searched, and the tool tells you so. Text broken across two lines can also be missed, which is one more reason to look at every page before you share the result.` ] },
  ],
  faq: [
    { q: 'Can someone recover text under the boxes?', a: 'On pages with boxes the original text is not in the new file, because the page was replaced by an image with the boxes burned in.' },
    { q: 'Can I redact only part of a page and keep the rest searchable?', a: 'No. A page with any box becomes a single image. Pages without boxes stay as they were.' },
    { q: 'Is this suitable for legal disclosure?', a: 'It performs genuine removal, but you remain responsible for checking the result. For high-stakes filings, follow the rules of the court or authority and verify carefully.' },
    { q: `Does automatic search catch everything?`, a: `No. It finds text that matches your choices in the PDF text layer. It cannot see text inside pictures, and it can miss text split across lines. Always review the pages before sharing.` },
  ],
};
