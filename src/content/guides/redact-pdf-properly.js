export default {
  slug: 'redact-pdf-properly', title: 'How to redact a PDF properly: why black boxes are not enough', readMinutes: 6,
  description: 'Hiding text under a black rectangle does not remove it. Learn how to redact so the information is truly gone, and how to check your work.',
  date: '2026-11-22', tools: ['redact', 'metadata', 'blur-pixelate-image', 'compress'],
  sections: [
    { h: `The mistake that keeps happening`, p: [
      `People often cover sensitive text in a PDF by drawing a black rectangle over it, or by highlighting it in black. On screen it looks perfect. But the text is still in the file. Anyone can select it, copy it into another document or find it with the search function. Several well-known leaks of names and figures have happened in exactly this way.`,
      `Redaction means removing the information, not hiding it. A correctly redacted file contains nothing under the black area, because there is nothing left to find.` ] },
    { h: `Test your own file first`, p: [
      `Before you trust any redacted PDF, try three things. Press Ctrl and A, or Cmd and A on a Mac, to select all text and see whether the hidden text lights up. Use the search function to look for a word you covered. Copy a few lines and paste them into a notepad. If hidden words appear in any of these, the redaction failed.`,
      `Run the same tests on a file you receive from someone else, if the contents matter. It takes a minute and can prevent a serious mistake.` ] },
    { h: `How proper redaction works`, p: [
      `There are two honest approaches. Professional PDF software has a redact feature that deletes the text and graphics under the marked area when you apply it. The other approach is to turn the page into a picture with the black boxes drawn into the pixels. A picture contains no text, so there is nothing to select, copy or search.`,
      `The Redact PDF tool on this site uses the second approach. You can mark areas by drawing boxes, or let the tool find emails, phone numbers, long numbers such as card and ID numbers, or words you type, and mark them for you. Pages with marks are drawn to an image with the boxes burned in and replace the original pages. Pages without marks are kept as they were.` ] },
    { h: `What the trade-off is`, p: [
      `A flattened page is a picture, so its remaining text can no longer be selected or searched, and the page may take more space. For a document you are sending to someone to read, this is usually fine. If you need the text to stay searchable on redacted pages, you would need a tool that edits the PDF content directly and removes only the marked parts.`,
      `Automatic search works only when the PDF has a real text layer. Scanned pages are pictures already, so nothing can be found automatically and you draw boxes by hand. Text broken across two lines can also be missed, so always read every page after the search.` ] },
    { h: `A redaction checklist`, p: [
      `Mark every occurrence, including headers, footers, captions and tables. Cover names and numbers completely, with a small margin. Redact the files you attach too, not just the main document. After you download the result, repeat the select, search and copy tests, and look at every page with your own eyes.`,
      `Then deal with what sits outside the pages. Document properties can contain an author name and the software used, and comments, attached files and hidden data can hold the same information you just removed. The PDF Metadata Cleaner shows these and removes them.` ] },
    { h: `Keep the original, and know the limits`, p: [
      `Redaction is permanent in the file you share, so keep your unredacted original somewhere safe. If you need to disclose documents for legal or official reasons, follow the rules of the authority involved and check the result carefully. A tool can remove the data, but you remain responsible for deciding what must be removed.` ] },
  ],
  faq: [
    { q: `Can someone recover text under the black boxes in your tool?`, a: `On pages with boxes, no. Those pages are replaced by images with the boxes drawn into the pixels, so the text is not in the new file. Test it with select and search.` },
    { q: `Is blurring text safe?`, a: `Not for important data. Strong blur or pixelation can sometimes be partly reversed. A solid black box cannot.` },
  ],
};
