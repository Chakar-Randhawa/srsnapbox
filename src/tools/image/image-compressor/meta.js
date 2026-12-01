export default {
  slug: 'image-compressor', icon: 'compress', title: 'Image Compressor',
  short: 'Shrink JPG, PNG and WebP photos in bulk and see the exact size saved for each one.',
  description: 'Compress images online for free. Choose quality and maximum size, process many photos at once and see before and after sizes. Nothing is uploaded.',
  keywords: ['compress image', 'reduce image size', 'image compressor no upload', 'compress jpg', 'webp converter'],
  sections: [
    { h: `What this tool does`, p: [
      `Image Compressor makes photos and graphics smaller so they upload faster, load faster and fit within size limits. Add as many images as you like, choose a format, a quality level and, if you want, a maximum size for the longest side, and every file is processed in turn. Each row shows the original size, the new size and the percentage saved, so you can judge the result at a glance.`,
      `Everything happens in your browser. Your pictures are decoded, resized and re-encoded on your own device and are never sent anywhere, which matters when the photos are personal or belong to a client.` ] },
    { h: `Choosing quality and size`, p: [
      `For photographs, a JPG or WebP quality between 70 and 80 is the usual sweet spot. Below that, blocky patches begin to appear in skies and skin tones. Above it, the file grows quickly with very little visible gain. If you are unsure, start at 75, look at one result at full size, and adjust.`,
      `The longest-side setting often saves more than quality does. A phone photo is typically 4000 pixels or more across, while a web page rarely shows an image wider than 1600 pixels. Limiting the longest side to 1920 or 1280 pixels can cut the file to a fraction of its size with no visible difference on screen.` ] },
    { h: `JPG or WebP?`, p: [
      `JPG works everywhere and is the safe choice for email, documents and older software. WebP is a newer format that usually produces noticeably smaller files at similar quality and is supported by every current browser, so it suits websites. Some browsers, including Safari, cannot write WebP files from a page. When that happens the tool tells you and saves PNG instead, so you are never given a file in a format you did not expect without notice.`,
      `PNG is deliberately not offered here, because it is lossless and cannot be shrunk with a quality setting. For graphics with flat colours and sharp edges, such as screenshots and logos, PNG is often already efficient. Use the Image Resizer to reduce its dimensions instead.` ] },
    { h: `How compression works`, p: [
      `Lossy formats such as JPG and WebP divide the picture into small blocks and keep the detail the eye notices most while discarding fine variations it barely notices. The quality slider sets how aggressively detail is discarded. Because the discarded information is gone for good, always keep your original photo and compress a copy.`,
      `Downscaling is done in stages, halving the size repeatedly and finishing with a single smooth step, which produces cleaner edges than shrinking in one jump. Transparent areas are filled with white when saving as JPG, because JPG has no transparency.` ] },
    { h: `Typical uses`, p: [
      `Bloggers and shop owners compress product photos so pages load quickly on mobile connections. People attach photos to emails and application forms that cap attachment size. Designers produce lightweight previews for clients, and anyone with a nearly full phone can shrink a folder of old pictures before archiving them.`,
      `When you need one exact target, for example under 200 KB for a form, lower the quality a few points at a time and watch the size column. The numbers are the real file sizes, not estimates.` ] },
    { h: `Common problems and fixes`, p: [
      `The new file is bigger than the original: the original was already well compressed. The tool flags this on the row. Keep the original, or lower the quality, or reduce the longest side.`,
      `A photo appears sideways: the tool reads the rotation your camera stored and applies it, so photos should come out upright. If one does not, rotate it with the Photo Editor first.`,
      `A file is not accepted: only formats your browser can open are supported. HEIC photos from some iPhones cannot be read by every browser; export them as JPG from the Photos app first.`,
      `The page slows down with many large files: each image is processed one at a time, but very large batches use a lot of memory. Compress in groups of twenty or thirty.` ] },
  ],
  faq: [
    { q: `Will compressing reduce the quality of my photos?`, a: `Lossy compression always discards some detail. At quality 70 to 80 the difference is usually hard to see at normal viewing sizes, and your originals are never changed.` },
    { q: `Is there a limit on the number of images?`, a: `No fixed limit. Memory is the practical limit, so batches of a few dozen work best.` },
    { q: `Do the compressed images keep their metadata?`, a: `No. Images are redrawn, so camera details and location data are left out. That is a privacy benefit, and the EXIF Viewer and Remover shows you what a photo contained.` },
    { q: `Can I download all results at once?`, a: `Yes. When more than one image has been processed, use Download all as ZIP.` },
    { q: `Which setting gives the smallest file?`, a: `WebP at a quality around 60 to 70 with a smaller longest side. Check one result at full size before processing the rest.` },
  ],
};
