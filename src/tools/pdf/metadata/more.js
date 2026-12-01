export default {
  sections: [
    { h: 'Why metadata deserves attention', p: [
      'Documents travel. A PDF you export today may be forwarded, posted on a website or kept for years, and the information record inside it travels with it. Common surprises include the author name of a colleague who first drafted a template, the name of an internal project in the title, a software name that reveals your toolchain, and creation dates that contradict a story about when something was written.',
      'Journalists, lawyers, job applicants and anyone sharing a document outside their organisation have good reason to look at this record before sending. A tidy, intentional set of properties also looks more professional than a title that says "Document1".' ] },
    { h: 'Understanding each field', p: [
      'Title is shown in a viewer\'s window or tab, and search engines often use it for PDFs published on the web, so a meaningful title helps readers and search. Author is frequently filled in automatically from your computer or office account. Subject and Keywords are free text used for search and cataloguing.',
      'Creator names the application the document was written in, such as a word processor. Producer names the program that converted it to PDF. Together they are a fingerprint of how a file was made, which can be useful for debugging and unwelcome for privacy.',
      'The creation and modification dates record when the file was first and last saved. They are informational, and they are removed when you choose to remove all metadata.' ] },
    { h: 'A sensible workflow', p: [
      'Open the file here and read the fields before deciding. If you only need to fix a title or an author name, edit the fields and save. If the file is going to someone outside your organisation and you do not want to disclose how it was made, remove all metadata, then set only a title if you want one.',
      'Remember that removing metadata does not alter content. If the document itself mentions names or internal details, those are visible in the pages and need redaction, not metadata cleaning.' ] },
    { h: 'Technical background', p: [
      'The PDF format keeps these fields in a "document information dictionary" near the end of the file. Newer files also store a duplicate set in an XMP packet, an XML document attached to the file\'s catalogue. Software that reads either one can display the details, so a thorough cleaning has to deal with both, which is why this tool reports on and removes the XMP block.',
      'Saving writes the file again with the changed record. The tool does not stamp its own name into the Producer field, so a cleaned file contains no trace of having been processed here beyond what remains in the page content itself.' ] },
    { h: 'Common problems and how to fix them', p: [
      'A viewer still shows the old title after you edit: some viewers cache properties or read the XMP block first. Keep "Also remove the XMP block" ticked so the viewer falls back to the standard fields.',
      'A field comes back after cleaning: the field may be repeated in the pages themselves, for example in a header or footer. That is page content and not metadata.',
      'The tool says the file could not be read: the PDF may be damaged or password-protected. Unlock it first.',
      'You need to keep dates: use Save with my edits, which leaves the dates as they were.' ] },
    { h: 'Metadata in different kinds of work', p: [
      'Researchers and students sharing papers often want a correct title and author so the file shows properly in reference managers and search results. Editing the title and author here fixes a file that opens as "Microsoft Word - final_v7".',
      'Photographers, designers and agencies exporting client files may prefer to remove the creator and producer fields so the file does not advertise the software used. HR and legal teams usually remove author names from documents that will go outside the organisation.',
      'Whatever your case, decide deliberately. Looking at the fields takes seconds, and it is the cheapest privacy check there is.' ] },
    { h: 'Cleaning comments, attachments and scripts', p: [
      `Properties are only part of what a PDF can carry. Reviewers leave comments, highlights and sticky notes. Files can have other documents attached to them. Some PDFs contain JavaScript or actions that run when the file opens. When the file has any of these, the tool counts them and offers to remove them with a tick box.`,
      `Removing comments deletes notes, highlights, drawings and similar markup, but keeps links and form fields so the document still works. Removing attached files deletes embedded documents. Removing scripts takes out JavaScript and open actions, which is a sensible step before sending a file to people who do not need those features.`,
      `These options change the content of the document, not just its properties, so check the result in your viewer. Keep the original in case you need the comments later.` ] },
  ],
  faq: [
    { q: 'Does this remove digital signatures?', a: 'Changing a signed file invalidates its certificate-based signatures. Clean metadata before signing, not after.' },
    { q: 'Is anything hidden besides metadata?', a: 'Yes. Comments, attachments, hidden layers and the page content itself can all hold information. This tool deals with document properties only.' },
    { q: 'Will the file open the same way afterwards?', a: 'Yes. Pages, fonts and images are untouched.' },
  ],
};
