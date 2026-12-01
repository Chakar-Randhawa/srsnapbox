export default {
  slug: 'compress-pdf-under-200kb', title: 'How to compress a PDF to under 200 KB (and when you cannot)', readMinutes: 6,
  description: 'A practical guide to shrinking a PDF for visa, job and government portals: what makes PDFs big, the settings that work, and honest limits.',
  date: '2026-11-22', tools: ['compress', 'split', 'image-to-pdf', 'pdf-to-image'],
  sections: [
    { h: `Why portals ask for such small files`, p: [
      `Many online forms for visas, job applications, universities and government services accept only small uploads, often between 100 KB and 2 MB per document. The limit protects their servers and keeps uploads quick on slow connections. It is frustrating when your scanned certificate is 4 MB, but in most cases it can be fixed in a few minutes without making the document unreadable.`,
      `Before you start, check what the portal really requires: maximum size, accepted formats and whether the document must be a single PDF. Some portals count the limit in kilobytes and others in megabytes, and a few reject files for reasons unrelated to size, such as a password or an unusual page size.` ] },
    { h: `What makes a PDF large`, p: [
      `Almost always, pictures. A page that was scanned in colour at 300 dpi can take one to three megabytes by itself, because a scanner saves it as a photograph. A document typed in a word processor and saved as PDF is mostly text and fonts, and usually takes only tens of kilobytes per page.`,
      `That difference decides your strategy. If the PDF is a typed document, there is little to shrink, and a modest cleanup is enough. If it is a scan, reducing the image quality and resolution is what makes the file small. Page count matters too: twenty pages cannot be squeezed into 200 KB the way two pages can.` ] },
    { h: `Step by step with the Compress PDF tool`, p: [
      `Open the Compress PDF tool and choose your file. For a scan, pick Shrink images. This redraws every page as a compressed image, which is the method that gives large savings. Start with the Balanced strength and look at the size shown. If it is still too big, choose Strong, or type your limit in the target size box. The tool then tries stronger levels one after another until the file fits or it runs out of levels, and it tells you which level it used.`,
      `For a typed document, choose Optimize structure instead. It keeps the text selectable and exactly as it was, and it removes unused data, but it often saves only a little. Check the result panel, which shows the real sizes, and download only when the new file is smaller.` ] },
    { h: `Settings that make a big difference before you compress`, p: [
      `The best savings come from creating a smaller file in the first place. If you can rescan, scan in greyscale or black and white instead of colour, at 150 dpi instead of 300. Text stays readable at 150 dpi for most documents, and the file becomes a fraction of the size. If you photograph a document with a phone, crop away the table around the page and take the photo in even light.`,
      `If the document has pages you do not need, such as blank back sides or cover sheets, remove them first with the Organize PDF Pages tool. If the portal asks for several documents in one file, merge them after compressing each one, so you can control the size of every part.` ] },
    { h: `When 200 KB is not realistic`, p: [
      `A colour passport scan with a photograph, a long contract with many pages or a form with detailed stamps may not fit into 200 KB without becoming hard to read. Pushing the compression further makes text blurry and signatures unreadable, which can get a document rejected for a different reason.`,
      `In that case, look for another route: ask whether the portal accepts several smaller files, whether it has a higher limit for a particular document type, or whether you can upload a JPG of the single page that matters. Never reduce quality so far that a reviewer cannot read the numbers and names.` ] },
    { h: `Check the result before you upload`, p: [
      `Open the compressed file and zoom to 100 percent. Read the smallest text on the page. Check that stamps, signatures and photographs are recognisable. If anything is unclear, go back one step to a lighter strength.`,
      `Keep your original file. Compression discards information that cannot be restored, so always work on a copy and store the untouched original safely.` ] },
    { h: `A note on privacy`, p: [
      `Identity documents and certificates are sensitive. Many online compressors upload your file to a server, where you cannot see how long it is kept. SRSnapBox compresses in your browser, so the file never leaves your device. You can check this yourself by opening the network tab of your browser developer tools while you use the tool and watching that no file is sent.` ] },
  ],
  faq: [
    { q: `Why is my compressed PDF still large?`, a: `It probably has many pages or colour photographs. Use the Strong level, rescan in greyscale at 150 dpi, or split the document into smaller files.` },
    { q: `Will compression make text unreadable?`, a: `Not at moderate strengths. Shrink images turns pages into pictures, so text is no longer selectable, but it stays readable. Check at 100 percent zoom before uploading.` },
  ],
};
