export default {
  slug: 'organize', icon: 'organize', title: 'Organize PDF Pages', short: 'Reorder, rotate and delete pages in one visual grid.',
  description: 'Reorder, rotate and delete PDF pages in a single visual editor. Drag pages into place and save. Works in your browser with no upload.',
  keywords: ['reorder pdf pages', 'rotate pdf pages', 'delete pdf pages', 'organize pdf'],
  sections: [
    { h: 'One grid for the three most common fixes', p: [
      'Most PDF clean-up is some mix of three things: a page is upside down, a page should not be there, or pages are in the wrong order. This tool puts all three in one grid so you do not have to run the file through three separate tools.',
      'Every page appears as a thumbnail. Drag a page to a new position, or use the arrow buttons if you prefer the keyboard or a touch screen. Rot turns a page 90 degrees clockwise each press, and Del marks a page for removal. Removed pages stay visible but faded, and Undo brings them back until you save.' ] },
    { h: 'Typical uses', p: [
      'Scanned documents often come out with a few sideways pages. Rotate only those pages and leave the rest alone.',
      'A report built from several sources may need its title page moved to the front or an outdated appendix removed. Both take a single drag or click.',
      'Duplex scans made without a feeder can come out in the wrong order. Reordering lets you restore the correct sequence visually.' ] },
    { h: 'What is saved', p: [
      'Pages are copied into a new document with the rotation you chose applied on top of any rotation they already had. Text stays selectable and image quality is untouched because nothing is re-rendered.',
      'Processing happens in your browser. The file is not uploaded.' ] },
    { h: 'Notes', p: [
      'The counter at the top shows how many pages will be kept. You cannot save a document with zero pages.',
      'Thumbnails show the original pages. After you rotate a page, the thumbnail rotates with it so you can check the result before saving.',
      'Password-protected PDFs must be unlocked first.' ] },
  ],
  faq: [
    { q: 'Can I rotate just one page?', a: 'Yes. Rotation is per page. Press Rot on that page until it faces the right way.' },
    { q: 'Is deleting a page reversible?', a: 'Until you save, yes. Press Undo on the faded page. Once saved, the new file simply does not contain it, and your original file is unchanged.' },
    { q: 'Does it change the original file?', a: 'No. You download a new file and your original stays as it was.' },
  ],
};
