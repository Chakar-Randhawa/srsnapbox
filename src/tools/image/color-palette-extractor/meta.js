export default {
  slug: 'color-palette-extractor', icon: 'palette', title: 'Color Palette Extractor',
  short: 'Pull the dominant colours out of any image as HEX and RGB codes, ready to copy as CSS.',
  description: 'Extract a colour palette from an image. Get HEX and RGB codes of the dominant colours, copy them or export CSS variables. Free, in your browser.',
  keywords: ['color palette from image', 'extract colors from image', 'image color picker', 'hex color finder', 'dominant colors'],
  sections: [
    { h: `What it does`, p: [
      `Color Palette Extractor looks at a picture and finds the handful of colours that best represent it. You get each colour as a HEX code and as RGB values, along with the share of the image it covers. Click any swatch to copy its code, copy the whole list at once, or copy a ready-made block of CSS variables to paste into a stylesheet.`,
      `Designers use it to build a brand palette from a logo or photograph. Developers use it to match a website to a hero image. Anyone decorating a room or planning an outfit can use it to name the colours they are drawn to in a picture.` ] },
    { h: `How the colours are chosen`, p: [
      `The picture is first reduced to a small copy, around 220 pixels on its longest side, which is plenty to capture its colours and keeps the work fast. The tool then applies a method known as median cut. All the pixels start in one group. The group with the widest spread in red, green or blue is split into two at the middle of that spread, and this repeats until there is one group per colour you asked for. Each swatch is the average of its group.`,
      `Because each colour comes from a group of similar pixels, the result is a set of colours that actually appear in the picture rather than a few extreme pixels, and they are ordered by how much of the image they cover.` ] },
    { h: `Choosing how many colours`, p: [
      `Between five and six colours suits most palettes: a dominant colour or two, a few supporting tones and an accent. Use three or four for a very simple identity, and eight to ten when the picture is rich and you want finer shades such as several different greens in a landscape.`,
      `Moving the slider recalculates instantly, so it is worth experimenting. Remember that a large share of one swatch, such as a blue sky, can push smaller accents lower in the list.` ] },
    { h: `Using the results`, p: [
      `HEX codes such as #1F6F8B work in CSS, design tools and most software. RGB values are shown for tools that ask for numbers. The CSS option produces a root block with custom properties named color-1, color-2 and so on, which you can rename to roles such as primary and accent.`,
      `Check contrast before using colours for text. Pale text on a pale background is hard to read, and web accessibility guidelines call for a contrast ratio of at least 4.5 to 1 for normal text. A palette gives you candidate colours, and testing them against each other is your next step.` ] },
    { h: `Getting the best palette`, p: [
      `Use the original, clean image. Heavily compressed or filtered pictures shift their colours. Crop away borders and watermarks first, because a white border will appear as a large share of white in the results.`,
      `Photographs with strong lighting produce palettes that reflect the light as well as the objects, for example warm oranges in a sunset scene. If you want the true colour of an object, use a photo taken in even daylight.` ] },
    { h: `Common problems and fixes`, p: [
      `The palette shows grey instead of the colour I expected: a large area of muted colour dominates the picture. Increase the number of colours, or crop to the area you care about.`,
      `Transparent areas are ignored: pixels that are mostly transparent are skipped, so a logo on a transparent background gives you the logo colours rather than a block of white or black.`,
      `Copying does not work: some browsers block copying on pages that are not secure. Select the code by hand and copy it, or use a modern browser over HTTPS.` ] },
  ],
  faq: [
    { q: `Can I pick one exact pixel colour?`, a: `Not in this tool. It finds representative colours across the whole picture. For one pixel, use your operating system or a design tool's eyedropper.` },
    { q: `Why do the colours differ slightly from what I see?`, a: `Each swatch is the average of many similar pixels, so it is a typical shade, not one specific pixel.` },
    { q: `Is my image uploaded?`, a: `No. The palette is calculated in your browser.` },
    { q: `Can I use these colours commercially?`, a: `Colours themselves are not restricted, but the image you took them from may be. Check the rights to the picture if it is not yours.` },
    { q: `How many colours can I extract?`, a: `Between three and ten.` },
  ],
};
