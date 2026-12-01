export default {
  sections: [
    { h: 'Everyday uses', p: [
      'Photographing paperwork with a phone is faster than scanning, but offices and portals usually want a PDF. Take a photo of each page, add them here in order and you have a single document with consistent page sizes.',
      'Students turn photographed handwritten notes or whiteboards into one shareable file. Landlords and tenants bundle photos of a property for an inspection report. Freelancers combine screenshots of a design into a single PDF to send for approval.',
      'Receipts are a frequent case: a stack of photographed receipts as one PDF is much easier to attach to an expense claim than twenty separate pictures.' ] },
    { h: 'Choosing page size, orientation and margins', p: [
      'A4 and US Letter are the standard sizes for printing and for forms, so choose the one your recipient\'s country uses. A4 is the standard in most of the world and Letter is used in the United States and Canada.',
      '"Same size as the image" produces a page exactly as large as the picture. That is the right choice for screenshots and graphics, where a white border would look odd, and for documents that will only be read on a screen.',
      'Margins matter for printing. Many home printers cannot print right to the edge, so a 5 to 10 mm margin prevents clipping. With automatic orientation, a wide photo gets a landscape page and a tall photo a portrait page, so nothing is shrunk unnecessarily.' ] },
    { h: 'Getting a clean result from photos', p: [
      'Photograph pages flat, in even light, from directly above. Shadows and tilt cannot be fixed here, because this tool places images and does not edit them. Cropping the photo to the edges of the paper before you add it gives noticeably tidier pages.',
      'High-resolution phone photos are large. A twelve-page document of full-size photos can easily reach tens of megabytes. If you need to email it, run the result through the Compress tool afterwards.',
      'Reorder before building. The numbers beside each file name show the page number it will get, so check them against your intended order.' ] },
    { h: 'How images are embedded', p: [
      'Each image is drawn by your browser first. That step applies the rotation stored by your phone camera, converts less common formats such as WebP and GIF, and flattens transparent areas onto white. The result is encoded as PNG when the source was PNG, and otherwise as JPEG at 92% quality, then embedded in the PDF page.',
      'Re-encoding a JPEG once at that quality is visually lossless for photographs and documents, which is why this is the default. The page contains one image scaled to fit, centred within the margins and with its proportions preserved.' ] },
    { h: 'Common problems and how to fix them', p: [
      'An image is rejected: the message names it. HEIC photos from some iPhones are not readable by every browser. Share them as JPG from the Photos app, or use Safari.',
      'Pages appear in the wrong order: drag the thumbnails or use the arrow buttons, and look at the numbering under each one.',
      'The PDF is too large: choose Compress PDF afterwards, or reduce the size of your photos before adding them.',
      'Text on the PDF cannot be selected: that is expected, because the pages are pictures. Converting pictures to searchable text needs optical character recognition, which this tool does not do.' ] },
    { h: 'Taking better photos of paper', p: [
      'Place the paper on a plain, darker surface so the edges are easy to see, and photograph it from straight above with the phone parallel to the page. Turn on the grid lines in your camera app to line up the edges. Natural daylight from a window gives the most even result, and holding the phone over the page often casts a shadow, so shift a little to one side.',
      'Many phone gallery apps have a built-in document scanning or crop mode. Using it before you add images here flattens perspective and brightens the paper, which this tool cannot do. Keep the pages in a single folder named in order so the selection dialog lists them the way you want.' ] },
  ],
  faq: [
    { q: 'Is the text in my photos searchable afterwards?', a: 'No. The pages are images. Searchable text needs OCR, which is not part of this tool.' },
    { q: 'Why are transparent PNG areas still transparent but JPG ones white?', a: 'PNG keeps its transparency. Other formats have none, so any transparent area is filled with white before embedding.' },
    { q: 'How many images can I add?', a: 'There is no fixed number. Memory is the limit, so very large photo batches are best done in groups.' },
  ],
};
