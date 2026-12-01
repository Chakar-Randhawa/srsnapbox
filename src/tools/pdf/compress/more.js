export default {
  sections: [
    { h: 'When you actually need a smaller PDF', p: [
      'The usual reason is an upload or email limit. Email services commonly cap attachments at around 25 MB, and many application portals accept only a few megabytes. A scanned contract or a photo-heavy brochure often exceeds that by a wide margin.',
      'Smaller files also open faster on slow connections and phones, and cost less to store and back up. If you are sending a document to be read rather than printed, a smaller version is usually better for everyone.' ] },
    { h: 'Picking the right method and strength', p: [
      'Start with the question: do you need the text to stay selectable? If you do, use Optimize structure and accept a modest saving. If the document is only to be read, signed on paper or printed, Shrink images gives far bigger reductions.',
      'Within Shrink images, begin with Balanced. If the result is still too large, try Strong and look at the output. If small print became hard to read, go back to Light. Compression is always a trade between size and sharpness, and the right point depends on your document. A page of large type survives Strong easily, while a page of footnotes may not.',
      'Because the original is never changed, you can try all three strengths and keep the smallest result that still reads well.' ] },
    { h: 'What is inside a large PDF', p: [
      'Size almost always comes from images. A scanned page stored at 300 dpi in colour can take several megabytes by itself, and a 20-page scan reaches tens of megabytes. Text pages from a word processor are tiny by comparison, usually tens of kilobytes each.',
      'Shrink images reduces both the resolution and the quality of each page image. The three strengths correspond to about 100, 140 and 190 dots per inch, combined with progressively gentler JPEG settings. Screens and ordinary printing are comfortable at these levels, while professional print work needs the original.',
      'Optimize structure writes the file again with its objects packed into compressed streams. It cannot make images smaller, so it only helps files that were written wastefully.' ] },
    { h: 'Reading the result panel', p: [
      'After compressing, the panel shows the exact size before and after and the percentage saved. If the new file is not smaller, you are told and the download is not offered, so there is no risk of replacing a good file with a larger one.',
      'The percentage is calculated from the real file sizes in bytes, not an estimate made before processing. If you want a particular target, such as under 5 MB, try the next stronger setting until the number fits.' ] },
    { h: 'Common problems and how to fix them', p: [
      'Compressed file is not much smaller: the PDF is probably mostly text, and there is little to remove. Check whether it has large images; if not, the file is already close to as small as it can be.',
      'Text looks pixelated: you used a strong image setting. Use Light or Optimize structure.',
      'Links and form fields stopped working: this is a consequence of turning pages into pictures. If you need them to keep working, use Optimize structure.',
      'The tab slows down on a large file: every page is rendered, which is heavy work. Split the document into parts, compress each and merge the parts again.',
      'Colour looks different: JPEG compression slightly changes subtle gradients and very fine colour detail. Use Light if colour accuracy matters.' ] },
    { h: 'Setting a target size', p: [
      `Many portals say a file must be under a fixed size, such as 2 MB. Type that number in the target field. The tool compresses at your chosen level first and, if the result is too big, moves to the next stronger level, repeating until the file fits or the strongest level has been tried. The result panel says which level was used.`,
      `Each attempt renders every page again, so large documents take longer when a target is set. If even the strongest level cannot reach the target, split the document into parts or remove pages you do not need, and compress the parts separately.` ] },
  ],
  faq: [
    { q: 'Will compression make a signed PDF invalid?', a: 'Any change to the file would break a cryptographic signature, and Shrink images rebuilds the pages entirely. Compress before signing, not after.' },
    { q: 'Can I compress to an exact size?', a: 'You can set a target in megabytes. In Shrink images mode the tool then tries stronger levels one after another until the file fits, and tells you which level it used. If even the strongest level is too large, it says so.' },
    { q: 'Is my document uploaded to compress it?', a: 'No. The work happens in your browser on your device.' },
  ],
};
