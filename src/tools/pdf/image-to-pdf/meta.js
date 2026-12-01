export default {
  slug: 'image-to-pdf', icon: 'fromimage', title: 'Image to PDF', short: 'Turn photos and scans into a PDF with page size, margins and order under your control.',
  description: 'Convert JPG, PNG, WebP and other images to one PDF. Choose A4, Letter or image size, set margins and reorder pages. No upload, free.',
  keywords: ['jpg to pdf', 'png to pdf', 'image to pdf', 'photos to pdf', 'webp to pdf'],
  sections: [
    { h: 'From photos to a clean PDF', p: [
      'Add one or many images and each becomes a page. Drag the thumbnails, or use the arrow buttons, to set the order. The page numbers beside each file name show the final sequence.',
      'Choose A4 or US Letter for documents that will be printed or emailed, or "Same size as the image" to keep each image at its natural size with no white borders. Orientation is automatic by default, so a landscape photo gets a landscape page. Margins range from none to 20 mm.' ] },
    { h: 'Phone photos and rotation', p: [
      'Photos taken on phones store their rotation as a hidden flag instead of turning the pixels. Many converters ignore the flag, which is why photos sometimes arrive sideways in a PDF. Here every image is redrawn by the browser before it is placed, which applies the flag, so photos come out facing the way they did on your phone.',
      'WebP, GIF, BMP and other formats your browser can open are converted automatically. Transparent areas of non-PNG images are filled with white.' ] },
    { h: 'Quality', p: [
      'PNG images are embedded losslessly. Other images are re-encoded once as JPEG at 92% quality, which is visually indistinguishable for photos and keeps the PDF reasonably small. If you need the exact original bytes of a JPEG preserved, this tool is not the right one.',
      'Everything is processed in your browser. Nothing is uploaded.' ] },
    { h: 'Troubleshooting', p: [
      'If an image is rejected, the message names the file. HEIC photos from some iPhones cannot be opened by every browser; export them as JPG first, or use Safari, which can read them.',
      'Very large batches of full-resolution photos use a lot of memory. If the browser slows down, build the PDF in two parts and merge them with the Merge PDF tool.' ] },
  ],
  faq: [
    { q: 'Can I mix JPG and PNG in one PDF?', a: 'Yes. Each image is handled separately.' },
    { q: 'Will my photos be stretched?', a: 'No. Images are scaled to fit the page and keep their proportions, centred within the margins.' },
    { q: 'Is there a watermark?', a: 'No.' },
  ],
};
