export default {
  sections: [
    { h: `Why people convert images`, p: [
      `Format problems are common. A website serves you a WebP image that your word processor refuses to open. A form accepts only JPG, but your screenshot is a PNG. A designer sends a PNG logo that you need as a JPG for a document. A phone saves photos in a format that older software does not know.`,
      `Converting solves all of these in seconds, and doing it in the browser means you do not need to install anything or send the file to a stranger's server.` ] },
    { h: `Converting for the web`, p: [
      `If you run a website, WebP is worth serving. It typically produces smaller files than JPG and PNG, which makes pages faster. Keep a JPG or PNG fallback if you must support very old software. Convert a few sample pictures, compare sizes and appearance, and decide based on the result.`,
      `For photographs, a WebP at quality 80 is often visually close to a JPG at quality 85 while being noticeably smaller. For graphics with transparency, WebP can replace PNG with a significant saving.` ] },
    { h: `Colours and gradients`, p: [
      `Lossless conversion, such as PNG to WebP lossless or JPG to PNG, keeps the pixels as they are. Lossy conversion changes them slightly. Smooth gradients, such as a sunset sky, are the first place that banding shows up when quality is too low, so raise the quality if you see stripes.`,
      `If colour accuracy is vital, for example for a brand colour in a logo, convert to PNG, which stores exact values.` ] },
    { h: `Batch conversion tips`, p: [
      `Add everything at once, choose the format and quality, and convert. Results keep their original base names with the new extension, so a folder of photos stays easy to recognise. Names that clash, for example the same file name from different folders, are numbered in the ZIP so nothing is overwritten.`,
      `Look at a few results before you delete the originals. Keep them until you are certain the converted files are what you need.` ] },
    { h: `Naming and organising converted files`, p: [
      `Converted files keep the original base name, so holiday-001.webp becomes holiday-001.png. Keep originals and conversions in separate folders so the two sets never get mixed up, and delete originals only after you have opened a few of the new files and confirmed that they look right.`,
      `If you plan to convert the same kind of file often, such as WebP downloads to JPG for a document, keep this page bookmarked. There is nothing to install, no account and no limit on how many times you use it.` ] },
  ],
  faq: [
    { q: `Is converting PNG to JPG lossless?`, a: `No. JPG is a lossy format, so a conversion discards some detail. Use a high quality setting if you need to keep it close to the original.` },
    { q: `Can I convert SVG files?`, a: `Not in this tool. It converts raster images such as photos and screenshots.` },
  ],
};
