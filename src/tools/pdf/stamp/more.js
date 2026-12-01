export default {
  sections: [
    { h: 'When to use a watermark', p: [
      'Watermarks communicate status. DRAFT tells a reader the document is not final, CONFIDENTIAL reminds people not to forward it, SAMPLE marks a preview of paid content, and a recipient\'s name discourages careless sharing. Business teams use them to make the status of a document obvious at a glance.',
      'They are not a security feature. A determined person with a PDF editor can remove a watermark, so use one to inform and to discourage casual reuse, not to protect something truly secret.' ] },
    { h: 'Making a watermark readable but unobtrusive', p: [
      'The best watermark can be seen without making the page hard to read. A mid-grey colour with 15 to 25 percent opacity usually works on text pages. Use a lower opacity on pages that are dense with small type, and a higher one on pages that are mostly white space.',
      'A 45 degree angle across the middle is the familiar look. The repeated layout is harder to crop out, because a mark appears in every part of the page, at the cost of being busier. Choose the centred layout for a clean look and the repeated one when the page may be partly cropped or photographed.',
      'Short text works best. One or two words at a large size is more effective than a long sentence at a small one.' ] },
    { h: 'Page numbers for real documents', p: [
      'Page numbering helps readers refer to places in a document in meetings and in print. Bottom centre is the usual choice for reports, bottom right for letters and contracts, and top right for academic submissions.',
      'The "Page 1 of 10" format helps the reader notice a missing page. Starting at a number other than 1 is useful for a chapter that continues a larger work, or when a cover page should not count. The total reflects the document\'s real length so that "of N" stays correct.' ] },
    { h: 'Rotated pages and technical notes', p: [
      'Scanned pages often carry a built-in rotation. The tool measures the page as it appears on screen, and rotates marks to match, so numbers sit at the bottom of what you see and the watermark reads the right way up on every page.',
      'Text is drawn using the standard Helvetica fonts, which are available in every PDF viewer and add almost nothing to the file size. They cover Latin letters, numbers and common punctuation. If your text uses other scripts the tool tells you instead of producing garbled output.',
      'The marks are added as page content on top of what is already there. Existing content is not altered.' ] },
    { h: 'Common problems and how to fix them', p: [
      'The watermark covers important text: lower the opacity, make it smaller, or use the centred layout.',
      'Page numbers collide with existing footer text: switch to a top position or a different corner. The tool places numbers at a fixed distance from the edge so they do not drift.',
      'The preview shows only page 1: this is intentional, and the downloaded PDF has the marks on every page.',
      'The result looks different in another viewer: opacity is supported by all current viewers but some very old ones draw semi-transparent text as solid. Test in the viewer your recipient will use if it matters.' ] },
    { h: 'Useful combinations', p: [
      'A review draft usually needs both marks: a pale DRAFT watermark so nobody mistakes it for the final version, and "Page 1 of 12" so comments can refer to a page. Turn both on in one pass and the result is ready to circulate.',
      'A contract bundle built from several files is best numbered after merging. First combine the files with Merge PDF, then add the page numbers here so the numbering runs continuously through the whole bundle.',
      'For documents sent to one named person, use a repeated watermark with their name at low opacity. It is a gentle reminder that the copy was prepared for them, and it makes accidental forwarding more noticeable.',
      'When printing, check a page on paper first. Light grey at low opacity can look stronger on a printer than on screen, and very pale marks can disappear on a draft-quality print.' ] },
  ],
  faq: [
    { q: 'Can I put the watermark behind the text?', a: 'Not in this version. Marks are drawn on top, so use a low opacity to keep text readable.' },
    { q: 'Can I skip the cover page when numbering?', a: 'Yes. Set Start numbering on page to 2. The cover stays clean, and the next page is numbered with your first number, 1 by default.' },
    { q: 'Does it change the original?', a: 'No. You download a new file.' },
  ],
};
