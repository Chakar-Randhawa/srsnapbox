export default {
  sections: [
    { h: 'Situations where merging saves time', p: [
      'Job and visa applications are the classic case. Many portals accept a single upload, but your CV, cover letter, degree certificate and reference letter live in four different files. Merge them in the order the employer asked for, name the result clearly and upload once.',
      'Bookkeeping is another. A month of invoices or receipts arrives as separate PDFs, and your accountant wants one file. A flatbed scanner that scans one sheet at a time produces the same problem: twenty one-page files that belong together. Students combine lecture handouts and chapters, and small businesses join a quote, terms and a price list into a single proposal.',
      'Legal and administrative work often needs a main document followed by its exhibits. The per-file page field is useful there: you can include the signed pages of an agreement without dragging along its long standard terms.' ] },
    { h: 'Getting order and page ranges right', p: [
      'The list from top to bottom is the order of the final document, and the thumbnail and page count beside each file help you confirm you have the right version. If two files have similar names, the first-page thumbnail is usually the quickest way to tell them apart.',
      'The page field accepts single pages, ranges and combinations separated by commas. Typing 1-3, 7 takes pages 1, 2, 3 and 7. Typing 4- takes page 4 to the end. Typing 2 takes only page 2. Pages are included in the order you type them, so 5, 1 puts page 5 before page 1, which is a handy way to fix a swapped pair without a separate step.',
      'Check the page counter beside the merge button. If you expected 24 pages and it says 21, one range is shorter than you meant.' ] },
    { h: 'What happens inside the file', p: [
      'A PDF is a collection of objects: page descriptions, fonts, images and the links between them. When you merge, the pages you chose are copied into a new document together with the fonts and images those pages use. Nothing is redrawn, which is why text stays sharp and selectable.',
      'This also explains file size. The result is roughly the sum of its parts, and if the same font is embedded separately in each source file it will be stored more than once. A merged file can therefore be a little larger than you expect. If size matters, run the result through the Compress tool afterwards.',
      'Pages keep their own dimensions. Merging an A4 file and a US Letter file gives a document with both page sizes, which every PDF viewer handles correctly but some printers may scale.' ] },
    { h: 'Common problems and how to fix them', p: [
      'A file is named in an error and cannot be added: it is either password-protected or damaged. Open it in your PDF viewer. If it asks for a password, save an unprotected copy first. If it will not open there either, the file itself is the problem.',
      'The merge button stays disabled: it needs at least two files. Add another file or press Clear all to start over.',
      'The browser becomes slow or the tab reloads on a phone: the work is done in your device\'s memory, so very large batches strain small devices. Merge in two or three smaller groups and then merge the results.',
      'A form field behaves oddly after merging: fields that share a name across files may be treated as one field. Merge first and fill the form afterwards, or give the fields different names in the source files.' ] },
    { h: 'Before you send the result', p: [
      'Scroll through the downloaded file once. It takes under a minute and catches a missing page or a duplicate before someone else does. Email services commonly limit attachments to around 25 MB, so if the merged file is larger than that, compress it or share it through a link instead.',
      'Give the file a meaningful name such as agreement-with-appendix-A.pdf. Recipients often save attachments without opening them first, and a clear name is part of looking organised.' ] },
  ],
  faq: [
    { q: 'Can I merge PDFs on my phone?', a: 'Yes, the tool works in mobile browsers. For many large files a computer is more comfortable because phones have less memory.' },
    { q: 'What if the files have different page sizes?', a: 'Each page keeps its own size. The merged file simply contains pages of different sizes.' },
    { q: 'Does the order I add files matter?', a: 'Only as the starting order. You can drag or use the Up and Down buttons to change it before merging.' },
  ],
};
