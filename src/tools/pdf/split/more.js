export default {
  sections: [
    { h: 'When splitting is the right tool', p: [
      'Splitting is about sending less. A 120-page report that your colleague only needs three pages of should not travel as a 120-page file. Extracting those pages makes the email lighter and keeps the rest of the document private.',
      'It also fixes batch scans. An office scanner often produces one long PDF from a stack of separate documents, such as a pile of two-page forms or one-page receipts. Splitting every 2 pages, or every page, turns that stack into individual files ready for filing.',
      'Long documents can be cut into chapters. Type each chapter as a range, for example 1-12, 13-30, 31-58, and you get one file per chapter, named in order, in a single ZIP. Students use this to share only the relevant reading, and publishers use it to deliver sample chapters.' ] },
    { h: 'Choosing the right mode', p: [
      'Use "Keep the pages I select" when you are picking out a handful of pages and want them together in one file. You see the pages, so you do not need to remember numbers.',
      'Use custom ranges when the boundaries are known, for example from a table of contents. Each comma-separated part becomes its own file, so 1-3, 4-6 makes two files while 1-6 makes one.',
      'Use every N pages when the document is made of equal blocks. Use every page for a one-page-per-file result. The last file in "every N pages" may be shorter if the page count is not an exact multiple, which is expected.' ] },
    { h: 'How the output is built', p: [
      'For each output file the tool creates a new, empty PDF and copies the chosen pages into it, together with the fonts and images those pages need. Pages are not redrawn, so text remains selectable and images are byte-for-byte what they were.',
      'Page-level content is preserved. Document-level extras such as bookmarks, the table of contents tree and document properties belong to the whole document and do not carry over into the pieces. If a split part should keep its original author or title, set them afterwards with the PDF Metadata Cleaner.',
      'File names are based on your original name with a part number, such as contract-part1.pdf. Rename them after downloading if you need something more specific.' ] },
    { h: 'Common problems and how to fix them', p: [
      'The message says a range is outside the document: page numbers start at 1 and cannot exceed the page count shown at the top. Remove spaces inside numbers and use a hyphen between the start and end.',
      'Nothing happens when you click a thumbnail: thumbnails only select pages in "Keep the pages I select" mode. In other modes they are just a preview.',
      'The ZIP is large: it contains full-quality pages, and a file split into single pages can be bigger in total than the original because shared fonts are copied into each piece.',
      'Page thumbnails look blank for a moment: they are drawn one by one so the page stays responsive on long documents, so wait a second or two.' ] },
    { h: 'Good habits', p: [
      'Keep the original file until you have opened the pieces and confirmed they are what you expected. Splitting never alters the original, but a copy you can return to makes experimentation free.',
      'If you plan to merge pieces from several documents later, name them as you go. A folder of files called part1 to part40 is hard to reassemble from memory.' ] },
    { h: 'Sharing less, safely', p: [
      'Extracting pages is a good way to share only what someone needs, but remember that the original file still contains everything. Send the extracted file, not the original, and check the pieces before they leave your hands.',
      'The pieces are new documents. They do not inherit the title, author or other properties of the original, so a split part opens with a plain, empty information record. That is usually what you want when sharing, and if you need a title on a part you can add one afterwards with the PDF Metadata Cleaner.',
      'If the pages you are sharing contain personal details that the recipient does not need, such as account numbers on a statement, redact them with the Redact tool before sending. Splitting removes pages, not the content of the pages you keep.' ] },
  ],
  faq: [
    { q: 'Can I split a scanned PDF?', a: 'Yes. Scanned pages are images inside the PDF, and splitting copies them unchanged.' },
    { q: 'Why does the split file size not add up to the original?', a: 'Fonts and images shared by many pages are copied into each piece, so the pieces together can be larger than the whole.' },
    { q: 'Can I remove pages instead of keeping them?', a: 'Yes. Choose Delete the pages I select, click the pages to remove and download the rest. The Organize PDF Pages tool also deletes pages and lets you reorder them.' },
  ],
};
