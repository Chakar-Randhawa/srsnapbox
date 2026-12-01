export default {
  sections: [
    { h: 'Where signing this way is useful', p: [
      'A lot of paperwork only needs a visible signature: school permission slips, rental inspection forms, delivery receipts, internal approvals, gym or club membership forms and many letters. Printing, signing by hand and scanning wastes time, and signing on the PDF itself takes seconds.',
      'Initialling every page of a long agreement is the other common case. Choose "Every page", place a small signature at the margin of one page and the same mark lands in the same spot on all of them.' ] },
    { h: 'Making a good signature', p: [
      'On a phone or tablet, draw with your finger or a stylus using the whole width of the drawing area. A bigger drawing gives a smoother result, and the tool crops and scales it to the ink, so there is no need to leave space around it.',
      'On a computer with a mouse, drawing is harder to make look natural. If you have a signature on paper, photograph it on plain white paper in good light and use Upload, or type your name in a script style. The upload option makes light backgrounds transparent automatically, so the signature sits cleanly on the page.',
      'Keep the signature reasonably small. On an A4 page, a width of around a quarter of the page looks natural next to a signature line.' ] },
    { h: 'Placement and rotation', p: [
      'Drag the signature on the page preview to where it belongs, such as just above a signature line, and use the size slider to fit. The preview is the page rendered by the same engine that shows PDFs in your browser, so alignment is accurate.',
      'Pages with a built-in rotation, common in scanned documents, are handled: you place the signature on the page as it appears on screen, and the tool converts that position into the page\'s underlying coordinates and turns the signature to match, so it comes out upright.' ] },
    { h: 'What a visible signature does and does not do', p: [
      'It adds an image to the page. That is perfectly adequate for many everyday uses and is what most people mean by signing a PDF. It does not prove who signed, does not detect later changes and is not a certificate-based digital signature.',
      'Certain documents, such as some contracts, tenders and government filings, require a qualified electronic signature issued by a trusted provider. If you are unsure which applies, ask the recipient before signing. When in doubt for important agreements, take advice rather than relying on any online tool.' ] },
    { h: 'Common problems and how to fix them', p: [
      'Upload keeps showing "no ink found": the image is too light or the background is dark. Use a dark pen on white paper in even light and crop closely.',
      'The typed signature looks different on another computer: typed styles use fonts installed on the device, so choose a style, then check the preview. Once downloaded the signature is an image and looks the same everywhere.',
      'Signature is in the wrong spot after downloading: re-check the page number in the controls. Signing "this page only" applies to the page currently shown.',
      'The preview is blurry: it is a screen-resolution preview. The signature itself is placed at its full resolution in the downloaded file.' ] },
    { h: 'Good habits when signing documents', p: [
      'Read the document before you sign it, and check that you are placing the signature on the right page and beside the right line. Signing a blank or unfinished document hands control of it to others.',
      'Keep the unsigned original and name the signed copy clearly, for example lease-signed.pdf. If someone else also has to sign, send them the signed file and not the original, so both signatures end up in the same document.',
      'Do not post a document with your signature image on a public page. A signature image can be copied from a PDF by anyone who can open it, so share signed files only with the people who need them.' ] },
  ],
  faq: [
    { q: 'Can I move or delete the signature after downloading?', a: 'No. It becomes part of the page. Keep your original file and sign a fresh copy if you need to change it.' },
    { q: 'Is the signature stored on your servers?', a: 'No. Nothing is uploaded, and the signature disappears when you close the tab.' },
    { q: 'Can several people sign the same file?', a: 'Yes. Download after the first signature, then open the result and add the next one.' },
  ],
};
