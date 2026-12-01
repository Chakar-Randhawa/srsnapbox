export default {
  slug: 'merge', icon: 'merge', title: 'Merge PDF', short: 'Combine PDFs in any order, and pick which pages from each file to include.',
  description: 'Merge PDF files online for free. Reorder with drag and drop, choose page ranges per file, and download one combined PDF. Files never leave your browser.',
  keywords: ['merge pdf', 'combine pdf', 'join pdf files', 'pdf merger no upload'],
  sections: [
    { h: 'What this tool does', p: [
      'Merge PDF joins two or more PDF files into one document. Unlike a plain "append" tool, each file has its own page field, so you can take only pages 1-3 of a contract and pages 5 onward of its appendix without trimming the originals first.',
      'Add your files, drag them into the order you want (or use the Up and Down buttons, which also work with a keyboard), and press the merge button. The combined file downloads straight away.' ] },
    { h: 'How to merge PDFs step by step', p: [
      'Choose two or more PDFs. Each appears with a thumbnail of its first page, its page count and its size, so you can confirm you picked the right files before combining them.',
      'Reorder the list. The order from top to bottom is the order in the result. If you only need part of a file, type pages such as 1-3, 7 in its field. Leave the field empty to use the whole file.',
      'Press "Merge and download". The counter beside the button shows how many pages the result will have, which is a quick way to catch a typo in a range.' ] },
    { h: 'What happens to your files', p: [
      'Everything runs in your browser tab using the open-source pdf-lib library. The PDFs are read from your device, combined in memory and handed back to you as a download. They are not sent to a server, so there is no upload wait and no copy of your documents sits anywhere else.',
      'Because the work uses your device\'s memory, very large batches (several hundred megabytes in total) may be slow on phones. If a merge fails, try combining fewer files at a time and merging the results.' ] },
    { h: 'Limits and troubleshooting', p: [
      'Password-protected PDFs cannot be merged until the password is removed. The tool will name the file it could not open instead of failing silently.',
      'Interactive form fields are kept on the pages they belong to, but fields from different files that share a name may behave as one field in some viewers. If you are combining forms, check the result before sending it.',
      'Bookmarks and the outline of the original files are not carried over to the merged document. The pages, text, images and links on the pages themselves are preserved.' ] },
  ],
  faq: [
    { q: 'Is there a limit on the number of files?', a: 'There is no fixed limit. The practical limit is your device\'s memory. Desktop browsers handle dozens of files comfortably.' },
    { q: 'Does merging reduce quality?', a: 'No. Pages are copied as they are, without re-rendering, so text stays selectable and images keep their original quality.' },
    { q: 'Can I merge only some pages of a file?', a: 'Yes. Type the pages in the field under the file, for example 1-3, 7.' },
    { q: 'Do I need to create an account?', a: 'No account, no sign-up and no watermark on the result.' },
  ],
};
