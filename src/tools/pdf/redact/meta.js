export default {
  slug: 'redact', icon: 'redact', title: 'Redact PDF', short: 'Black out sensitive content so it is genuinely removed, not just covered.',
  description: 'Redact a PDF so hidden text is truly removed. Draw boxes over sensitive content, download a flattened copy. Free, private, in your browser.',
  keywords: ['redact pdf', 'black out text in pdf', 'permanently remove pdf text', 'pdf redaction tool'],
  sections: [
    { h: 'Why a black rectangle is not enough', p: [
      'The most common redaction mistake is drawing a black box over text in an editor. The box hides the text visually, but the text is still in the file. Anyone can select it, copy it or search for it, and several well-known disclosures have happened exactly this way.',
      'This tool avoids that by changing what the page is. Any page you mark is drawn to an image with the black boxes painted into the pixels, and that image replaces the original page. The text underneath no longer exists in the file for that page.' ] },
    { h: 'How to redact', p: [
      'Open the PDF and drag on the page to draw a box over each thing you want removed. Drawing works with a mouse, a finger or a stylus. Use Undo last box if you slip. Move between pages with Previous and Next. The counter shows the total number of boxes.',
      'When you press Redact and download, only the pages with boxes are flattened. Other pages are copied unchanged and keep their selectable text.' ] },
    { h: 'What to know before sending the result', p: [
      'Flattened pages are images, so their text is no longer searchable. This is the price of true removal and is the same reason redacted documents are often scanned.',
      'Redaction affects the page content only. Document properties such as the author name can still be present; clean them with the PDF Metadata Cleaner. Bookmarks, comments and attachments on the original are not edited here, so check them if they could contain the same information.',
      'Always open the downloaded file and look at it, and try selecting text where the boxes are, before sharing.' ] },
    { h: 'Privacy', p: [
      'You are redacting sensitive documents, so it matters that nothing leaves your device. The file is processed in your browser tab and is not uploaded anywhere.' ] },
  ],
  faq: [
    { q: 'Is the redacted text really gone?', a: 'On pages with boxes, yes: those pages are replaced by images with the boxes burned in. Check the downloaded file to confirm.' },
    { q: 'Can I redact by searching for words?', a: 'Yes. Use Find text automatically to mark email addresses, phone numbers, long numbers or words you type. It only works on PDFs that have a real text layer, so for scans you draw boxes by hand.' },
    { q: 'Why did the file size change?', a: 'Flattened pages are stored as images, which can be larger or smaller than the original text pages.' },
  ],
};
