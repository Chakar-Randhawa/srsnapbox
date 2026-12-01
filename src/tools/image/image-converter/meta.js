export default {
  slug: 'image-converter', icon: 'convert', title: 'Image Format Converter',
  short: 'Convert images between PNG, JPG and WebP in bulk, with control over quality and transparent backgrounds.',
  description: 'Convert images between PNG, JPG and WebP online for free. Batch convert, set quality and choose a background for transparency. No upload.',
  keywords: ['png to jpg', 'jpg to png', 'webp to png', 'convert image format', 'png to webp'],
  sections: [
    { h: `What this tool converts`, p: [
      `Add any images your browser can open, such as JPG, PNG, WebP, GIF, BMP and AVIF, and convert them to PNG, JPG or WebP. The whole batch is processed with one set of options and can be downloaded as a ZIP. This covers the popular requests such as WebP to PNG, PNG to JPG and JPG to WebP in one place.`,
      `Conversion runs in your browser, so your pictures stay on your device.` ] },
    { h: `Which format should you pick?`, p: [
      `PNG is lossless and supports transparency. Choose it for logos, screenshots, diagrams and anything with sharp edges or text. Its drawback is size: photographs saved as PNG are many times larger than the same photo as JPG.`,
      `JPG is the universal format for photographs. It is small and opens everywhere, but it is lossy and has no transparency. Choose it for sharing photos, email and anything older software must open.`,
      `WebP is the modern middle path. It supports both lossy compression and transparency and is usually smaller than JPG or PNG. Every current browser displays it, though some older programs and a few upload forms still reject it, which is a common reason people convert WebP to JPG or PNG.` ] },
    { h: `Transparency`, p: [
      `Some images have transparent areas, for example a logo with no background. JPG cannot store transparency, so converting to JPG would normally turn those areas black or leave an odd result. This tool fills transparent areas with a colour of your choice, white by default, so the converted JPG looks the way you expect.`,
      `Going the other way does not create transparency. Converting a JPG to PNG preserves exactly what was there, including its background. Removing a background is a different task that needs an image editor.` ] },
    { h: `Quality and file size`, p: [
      `For JPG and WebP, a quality slider controls the trade-off. The default of 90 is intentionally high so converted files look the same as the originals. Lower it to 75 to 80 for noticeably smaller files.`,
      `Converting between lossy formats, for example JPG to WebP, applies compression a second time and loses a little more detail. When the original is available, convert from the original rather than from a copy that has already been compressed.` ] },
    { h: `Privacy and metadata`, p: [
      `Pictures are redrawn on a canvas and encoded again, so camera and location information stored in the original is not copied into the new files. If you want to see what a photo contained, use the EXIF Viewer and Remover.`,
      `Photos taken on phones are rotated using their stored orientation, so converted copies come out the right way up.` ] },
    { h: `Common problems and fixes`, p: [
      `The output is WebP-named PNG: some browsers, including Safari, cannot create WebP. The tool saves PNG instead and tells you on the row.`,
      `A GIF stops moving: only the first frame is converted. Animated formats are not supported here.`,
      `A HEIC photo will not open: not every browser can read HEIC. Export it as JPG from your Photos app, or use Safari, which can open it.`,
      `Colours look slightly different: JPG and WebP compression can shift subtle gradients. Raise the quality, or use PNG.` ] },
  ],
  faq: [
    { q: `Can I convert WebP to JPG?`, a: `Yes. Add the WebP files, choose JPG and convert.` },
    { q: `Does converting change the image size in pixels?`, a: `No. The width and height stay the same. Only the file format and compression change.` },
    { q: `Can I convert many files at once?`, a: `Yes. All files use the same settings and can be downloaded together as a ZIP.` },
    { q: `Will the converted file be smaller?`, a: `Usually, when going from PNG to JPG or WebP. Going from JPG to PNG makes files larger.` },
    { q: `Are my images uploaded?`, a: `No. Everything is done in your browser.` },
  ],
};
