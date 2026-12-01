export default {
  sections: [
    { h: 'Problems this solves in practice', p: [
      'Scans come out sideways more often than you would think. A document fed into a scanner in landscape orientation produces pages that read correctly only when you tilt your head. Rotating those pages here takes one click each, and it fixes the file for good, so every viewer shows it upright from then on.',
      'Mixed orientation is also common in reports: a table that needed a landscape page, surrounded by portrait pages. Rotation is per page, so you can correct only the pages that need it.',
      'Order problems appear when a duplex scan of a double-sided stack is done in two passes, front sides and then back sides. The pages come out interleaved wrongly, and drag-and-drop lets you restore the sequence by eye. Removing blank pages that scanners insert for back sides of single-sided sheets is a one-click job per page.' ] },
    { h: 'Working efficiently with a long document', p: [
      'Thumbnails load progressively, so you can start working on the first pages while the rest are still appearing. For big reorders, dragging across a long grid is tiring; the arrow buttons move a page one position at a time, which is precise and works well with a keyboard or a touch screen.',
      'Delete first, then reorder. Removed pages stay visible in faded form so you can still change your mind, but working with fewer pages makes the grid easier to read. The heading shows how many pages will be kept, which is a quick sanity check before saving.',
      'Rotate by looking, not by guessing. Each press turns the page 90 degrees clockwise and the thumbnail turns with it, so stop when the text reads normally.' ] },
    { h: 'How rotation is stored', p: [
      'PDF pages have a rotation setting. When you rotate a page here, the tool changes that setting instead of redrawing the page. That keeps text selectable and avoids any loss of quality, and it is exactly how a PDF viewer\'s own rotate command works when it saves.',
      'If a page already had a rotation, your rotation is added to it. A page that is stored as 90 degrees and that you turn once more becomes 180 degrees, so what you see in the thumbnail is what you get in the saved file.',
      'Page order is changed by copying pages into a new document in the sequence you set. As with the other tools, the original file is never modified.' ] },
    { h: 'Common problems and how to fix them', p: [
      'Dragging does not work on a touch screen: some mobile browsers do not support dragging items in a grid. Use the arrow buttons instead, which do the same thing.',
      'The saved PDF still looks sideways in one viewer: some old viewers ignore page rotation settings. Open it in a current browser or a mainstream PDF reader to confirm, and if you must support an old viewer, convert pages to images and rebuild with Image to PDF.',
      'The Save button says every page is removed: restore at least one page with Undo.',
      'A page looks blank in the grid: thumbnails are drawn one by one and may not have reached it yet. If it stays blank, the page may genuinely be empty, which is useful to know when removing blank scans.' ] },
    { h: 'A suggested routine for scanned paperwork', p: [
      'First delete blank and duplicate pages, then fix rotation, then correct the order, then save. Finish by merging the result with other documents if needed, and compress the final file if it is for email. Doing the steps in this order means each one works on a smaller, cleaner document than the last.' ] },
    { h: 'Bulk actions and blank pages', p: [
      `The toolbar above the grid applies a change to the whole document: rotate every page left or right, reverse the order, delete all even or odd pages, or restore everything that you removed. Deleting odd or even pages is a quick way to separate the front sides of a double-sided scan.`,
      `The plus button on a page inserts a blank page after it. The blank page takes the size of the page before it. This is useful for adding a spacer before a chapter, or for making a page count even before printing double-sided.` ] },
  ],
  faq: [
    { q: 'Can I add pages from another PDF here?', a: 'Not in this tool. Use Merge PDF with page ranges to combine pages from several files. You can insert blank pages here with the + button.' },
    { q: 'Does rotating reduce quality?', a: 'No. The tool changes the page\'s rotation setting and does not redraw the content.' },
    { q: 'Can I undo after saving?', a: 'Your original file is unchanged, so you can always start again from it.' },
  ],
};
