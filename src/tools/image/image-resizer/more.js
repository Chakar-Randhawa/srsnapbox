export default {
  sections: [
    { h: `Typical sizes for common jobs`, p: [
      `Different destinations want different sizes. A profile picture is usually shown at 400 pixels or less, so 512 by 512 is a comfortable upload. A blog header image fits well at 1200 to 1600 pixels wide. Social posts often use 1080 pixels on the long side, and email newsletters look best at 600 to 800 pixels wide so they fit every mail client.`,
      `Check the requirements of the place you are uploading to. Many sites resize your picture again after you upload it, which is why starting at a sensible size gives better results than uploading a huge file.` ] },
    { h: `Why retina screens want more pixels`, p: [
      `Phones and modern laptops pack several physical pixels into one CSS pixel. An image shown 600 CSS pixels wide looks sharpest if the file is about 1200 pixels wide. For websites, a good rule is to resize to twice the display width, then compress. Going beyond that adds weight and no visible gain.`,
      `Exceptions are full-screen photos, where the width of a large monitor matters, and very small icons, which should be provided at exactly twice their displayed size.` ] },
    { h: `Batch resizing a folder`, p: [
      `To prepare a folder of photos, add them all at once, choose Fit within with the width you want, and leave the height empty. Photos in portrait and landscape orientation will each become the width you set, which is not always what you want for portraits. Entering the same value for both width and height in Fit within makes the longest side that value, regardless of orientation, which is better for mixed folders.`,
      `Download the results as a ZIP and keep your originals in their own folder.` ] },
    { h: `Resizing and file size`, p: [
      `Resizing is one of the most effective ways to shrink a file. Halving the width and height of a picture leaves a quarter of the pixels, and usually a file around a quarter of the size. If your goal is a small file for email, resize first and then compress with the Image Compressor if it is still too large.`,
      `The size shown on each result row tells you immediately whether you have reached your target.` ] },
  ],
  faq: [
    { q: `Can I set a file size instead of dimensions?`, a: `Not directly. Resize to sensible dimensions, then use the Image Compressor and watch the size column.` },
    { q: `What happens to very small images?`, a: `They stay small unless you enable enlarging, since stretching a small image only makes it blurry.` },
  ],
};
