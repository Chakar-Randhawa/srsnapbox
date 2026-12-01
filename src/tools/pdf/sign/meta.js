export default {
  slug: 'sign', icon: 'sign', title: 'Sign PDF', short: 'Draw, type or upload a signature and drag it exactly where it belongs.',
  description: 'Sign a PDF online for free. Draw, type or upload your signature, place it anywhere on the page and download. No account, no upload.',
  keywords: ['sign pdf', 'add signature to pdf', 'esign pdf free', 'draw signature'],
  sections: [
    { h: 'Three ways to create a signature', p: [
      'Draw: sign with a mouse, trackpad, finger or stylus on the drawing pad. The signature is cropped to the ink automatically, so you do not have to draw it at the right size.',
      'Type: enter your name and choose a style. The style uses fonts installed on your device, so it can look slightly different on another computer.',
      'Upload: use a photo or scan of your handwritten signature. Light backgrounds are removed automatically. A dark signature on plain white paper gives the best result.' ] },
    { h: 'Placing it', p: [
      'Move through the pages with Previous and Next, then drag the signature into position. The size slider scales it while keeping its proportions. You can sign the current page only, or place the same signature in the same position on every page, which suits initials.',
      'The preview is drawn from the actual page, so the position you see is the position you get.' ] },
    { h: 'What this is, and what it is not', p: [
      'This adds an image of your signature to the page. That is accepted for many everyday purposes such as forms, permission slips and informal agreements. It is not a cryptographic digital signature, does not verify identity, and does not prove the document was not changed afterwards. Some contracts and government processes require a certified digital signature; check what the recipient requires.',
      'Your PDF and your signature are processed in your browser and are not uploaded.' ] },
    { h: 'Limits', p: [
      'Password-protected files must be unlocked first. The signature becomes part of the page content and cannot be moved after you download.' ] },
  ],
  faq: [
    { q: 'Is the signature legally binding?', a: 'That depends on where you are and what the document is. An image signature is accepted for many ordinary documents, but it is not a certified digital signature. Check the requirements of whoever receives it.' },
    { q: 'Is my signature stored anywhere?', a: 'No. It exists in your browser while the page is open and disappears when you close it.' },
    { q: 'Can I sign several pages?', a: 'Yes. Choose "Every page" to place the same signature at the same position on each page.' },
  ],
};
