export default {
  slug: 'image-resizer', icon: 'resize', title: 'Image Resizer',
  short: 'Change the pixel size of one or many images by width, height, exact size or percentage.',
  description: 'Resize images online for free. Set a width or height, an exact size or a percentage, in bulk, without uploading. Keeps proportions and quality.',
  keywords: ['resize image', 'change image size', 'image resizer online', 'resize photo pixels', 'scale image'],
  sections: [
    { h: `Three ways to resize`, p: [
      `Fit within keeps the picture in proportion. Enter a width, a height or both, and each image is scaled so it fits inside that box without being stretched. Enter only a width of 1200 and every image becomes 1200 pixels wide, with the height following automatically. This is the mode most people want.`,
      `Exact size forces a precise width and height. Use it when a form or a template demands, say, 600 by 600 pixels. Because it ignores proportions, a picture of a different shape will look stretched, so crop it first if the shape matters.`,
      `By percentage scales every image by the same factor, such as 50 percent. It suits batches of photos that differ in size but should all shrink by the same amount.` ] },
    { h: `Pixels, not inches`, p: [
      `Screen images are measured in pixels. The dpi or ppi number stored in a file is only a hint for printing and does not change how many pixels the picture contains or how big it looks on a screen. If you need a printed size, divide the pixels by the dpi: an image 1800 pixels wide prints about 6 inches wide at 300 dpi.`,
      `Common targets are 1080 pixels wide for social posts, around 1200 for blog images, 1920 for full-screen backgrounds and 512 for app icons. The tool lets you type any value.` ] },
    { h: `Shrinking and enlarging`, p: [
      `Making a picture smaller is safe: pixels are averaged and the result looks sharp. The tool shrinks in stages, which keeps edges cleaner than a single large reduction.`,
      `Making a picture larger cannot add detail that was never captured, so enlarged images look soft. Enlarging is off by default in Fit within mode, and you have to tick Allow enlarging small images to enable it. Moderate enlargements of up to about 150 percent are usually acceptable. Beyond that, expect visible blur.` ] },
    { h: `Saving options`, p: [
      `By default each image is saved in its own format, so a JPG stays a JPG and a PNG stays a PNG with its transparency. You can also convert to JPG, PNG or WebP while resizing. For JPG and WebP, a quality slider sets the balance of size and detail, and 85 to 90 is a safe default after resizing because resizing already removes data.`,
      `File names are extended with the new dimensions, for example holiday-1200x800.jpg, so resized copies never overwrite your originals.` ] },
    { h: `Limits and safety`, p: [
      `Browsers can only hold so much image data in memory. The tool refuses sizes above 12,000 pixels on a side or about 64 million pixels in total, and tells you so, rather than letting the tab crash.`,
      `Resizing happens entirely on your device. The pictures are not uploaded, so you can safely resize identity documents, children's photos and client work.` ] },
    { h: `Common problems and fixes`, p: [
      `The picture looks stretched: you used Exact size with a different aspect ratio. Switch to Fit within, or crop first.`,
      `Text in a screenshot looks fuzzy after shrinking: reduce by a smaller amount, or save as PNG, which avoids the extra softness JPG compression adds around fine text.`,
      `The file got larger: converting a JPG to PNG, or enlarging, increases the size. Keep the original format and a modest quality for the smallest result.` ] },
  ],
  faq: [
    { q: `Can I resize many images at once?`, a: `Yes. Add them all, set the size once and every image is processed with the same rule.` },
    { q: `Does resizing change the aspect ratio?`, a: `Only in Exact size mode. Fit within and percentage keep the original proportions.` },
    { q: `What is the best size for a website image?`, a: `Usually no wider than the space it fills on the page. For most content areas that is 800 to 1600 pixels.` },
    { q: `Will my transparent PNG stay transparent?`, a: `Yes, if you keep PNG or WebP as the output. JPG does not support transparency and fills it with white.` },
    { q: `Is my image uploaded?`, a: `No. Resizing runs in your browser.` },
  ],
};
