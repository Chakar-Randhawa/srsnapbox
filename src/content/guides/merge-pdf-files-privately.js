export default {
  slug: 'merge-pdf-files-privately', title: 'How to merge PDF files without uploading them anywhere', readMinutes: 5,
  description: 'Combine PDFs in the right order, use only the pages you need, and keep sensitive documents on your own device. Includes common problems and fixes.',
  date: '2026-11-22', tools: ['merge', 'organize', 'split', 'compress'],
  sections: [
    { h: `Why people merge PDFs`, p: [
      `Applications, claims, invoices and reports often have to be sent as a single file. A job application may need a CV, a cover letter and certificates in one document. An insurance claim may need forms, receipts and photographs. A tenant may need to send a contract with its appendices. Merging puts them in one place in a defined order.`,
      `The documents involved are often private: identity papers, bank statements, medical letters. That is the main reason to choose a tool that does not upload them.` ] },
    { h: `What happens when a website merges your PDFs`, p: [
      `Most online merge tools work by sending your files to a server. The server combines them and gives you a download link. You depend on the company to delete the files, to protect them while they are stored and not to look at them. You usually have no way to check any of this.`,
      `A browser-based tool works differently. The page contains the code that reads PDF files, and your browser runs it. The files are read from your disk into the memory of the tab, combined there and saved back as a download. No copy goes anywhere. If you lose your connection after the page has loaded, the tool still works for the pages that were already loaded.` ] },
    { h: `Merging step by step`, p: [
      `Open the Merge PDF tool and add your files. You can add several at once, or add more later. Each file shows a thumbnail of its first page, its page count and its size, so you can make sure it is the right one.`,
      `Drag the files into the order you want them to appear, or use the buttons to move them. If you only need part of a file, type the pages into the field next to it, for example 1-3, 7 for pages one to three and seven. Leave it empty to use the whole file. The tool shows how many pages the final document will have, which is a quick way to catch a typing mistake. Press Merge and download and open the result.` ] },
    { h: `Tips for a clean result`, p: [
      `Name your source files so that they sort in the right order, and use Sort A to Z to put them in that order in one click. Check page sizes: if you combine A4 documents with US Letter pages, the result has both sizes, which is fine on screen but can look odd when printed.`,
      `If the merged file is larger than an upload limit, compress it afterwards with the Compress PDF tool. If you need to rotate a few pages or remove blank ones, use the Organize PDF Pages tool on the merged file. If one source file is far too large, split it first and use only the pages you need.` ] },
    { h: `Common problems`, p: [
      `A file cannot be added: it is probably protected with a password, or damaged. Open it in your PDF viewer, remove the password and save a copy. The tool names the file that failed so you do not have to guess.`,
      `The merged file has no bookmarks: bookmarks belong to the original documents and are not carried over. Form fields from different files that share a name can behave as one field in some viewers, so merge first and fill in forms afterwards.` ] },
    { h: `How to check that nothing was uploaded`, p: [
      `Open the developer tools of your browser, usually by pressing F12, and go to the Network tab. Merge two files. You will see the page loading its own scripts, fonts and images. You will not see your PDF being sent, because nothing is sent. This takes a minute, and it is worth doing once with any tool that promises privacy.` ] },
  ],
  faq: [
    { q: `Is there a limit on how many files I can merge?`, a: `There is no fixed limit. Your device memory is the practical limit. Dozens of normal files work well on a computer.` },
    { q: `Can I merge only some pages from each file?`, a: `Yes. Type the pages you want in the field next to each file, for example 1-3, 7.` },
  ],
};
