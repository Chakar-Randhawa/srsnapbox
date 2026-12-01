export default {
  slug: 'metadata', icon: 'meta', title: 'PDF Metadata Cleaner', short: 'See what your PDF reveals about you, edit it, or remove it completely.',
  description: 'View, edit or remove PDF metadata such as author, title, software and dates, including the hidden XMP block. Free, in your browser, no upload.',
  keywords: ['remove pdf metadata', 'edit pdf properties', 'pdf author remove', 'pdf metadata viewer'],
  sections: [
    { h: 'What a PDF quietly says about you', p: [
      'Most PDFs carry a small information record: title, author, subject, keywords, the program that created it, the program that converted it, and creation and modification dates. Word processors often fill in your full name or your organisation\'s name automatically. When you share the file, you share that record too.',
      'This tool shows what is in the file before you decide anything, then lets you edit the fields or remove everything.' ] },
    { h: 'The hidden second copy', p: [
      'Many PDFs also contain an XMP metadata block, a second, richer copy of the same details. Tools that clean only the visible fields leave XMP behind, and the author name can still be read from it. This tool tells you whether the block is present, removes it when you remove all metadata, and offers to remove it alongside your edits so the two copies cannot disagree.' ] },
    { h: 'Edit or remove', p: [
      'Save with my edits writes your changed fields, and any field you empty is deleted rather than left blank. Remove all metadata deletes the information record and the XMP block together, including creation and modification dates.',
      'Editing leaves the dates as they were. Nothing is added: the file is not stamped with a new producer name by this tool.' ] },
    { h: 'What this does not cover', p: [
      'Metadata is only one place information hides. The visible content of the pages, text in annotations and comments, attached files and the filename itself are not changed. If you need to hide text on a page, use the Redact tool.',
      'Everything runs locally in your browser and the file is not uploaded.' ] },
  ],
  faq: [
    { q: 'Will removing metadata change how the PDF looks?', a: 'No. Pages, text and images are untouched.' },
    { q: 'What is XMP?', a: 'A second copy of document details stored as XML inside the PDF. It is separate from the standard fields and is often left behind by simple cleaners.' },
    { q: 'Does this remove comments or hidden text?', a: 'It can remove comments and markup, attached files and JavaScript when the file contains them. It does not change the visible text of the pages. Use Redact to remove content from a page.' },
  ],
};
