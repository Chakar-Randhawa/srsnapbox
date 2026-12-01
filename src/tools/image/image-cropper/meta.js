export default {
  slug: 'image-cropper', icon: 'crop', title: 'Image Cropper',
  short: 'Crop a photo freehand or to a fixed shape such as 1:1, 4:3 or 16:9, with exact pixel size shown.',
  description: 'Crop images online for free. Draw the area, lock the aspect ratio for square, 4:3 or 16:9 and download at full resolution. No upload.',
  keywords: ['crop image', 'image cropper online', 'crop photo square', 'crop to 16:9', 'trim image'],
  sections: [
    { h: `How to crop`, p: [
      `Open an image and drag on it to draw the area you want to keep. The rest is dimmed so you can see the result. Drag inside the box to move it, or draw a new one to start again. Below the picture, the exact pixel size of your selection is shown, so you always know what you will get.`,
      `Cropping is done on the original, full-resolution image, not on the preview. A 4000 by 3000 photo cropped to its middle third gives you a genuine 1333-pixel-wide image, not a scaled-up screenshot.` ] },
    { h: `Fixed shapes`, p: [
      `Many places need a particular shape. Square 1:1 suits profile pictures and many social posts. 4:3 and 3:2 are the shapes of most cameras and print sizes. 16:9 is the shape of video thumbnails and slides. Portrait shapes such as 3:4, 2:3 and 9:16 suit phone screens, stories and posters.`,
      `Choose a shape and a centred box of that shape appears, which you can drag into place. While you draw, the box keeps its shape and stays inside the picture, so there is no need to measure anything.` ] },
    { h: `Composition tips`, p: [
      `Crop to improve the picture, not only to fit a frame. Remove distracting edges, bring the subject closer and leave a little breathing room in the direction the subject faces or moves. A subject placed roughly a third of the way in from one side often looks more natural than one in dead centre.`,
      `Do not crop more than you need. Every crop reduces the pixel count, and a heavily cropped phone photo can be too small for print. Check the selected size shown on the screen before saving.` ] },
    { h: `Saving`, p: [
      `You can keep the original format or save as JPG, PNG or WebP. JPG is the compact choice for photos, PNG keeps transparency and exact pixels for graphics, and WebP is small and modern.`,
      `The file name gets a -cropped suffix so your original is untouched. Photos taken on phones are rotated according to the stored camera orientation before cropping, so what you see on screen is what you crop.` ] },
    { h: `Privacy`, p: [
      `The image is read from your device, cropped by your browser and saved back to your device. It is never uploaded, which makes this suitable for private photos, documents and screenshots.`,
      `Because the file is redrawn, camera and location data stored inside the original is not carried into the cropped file.` ] },
    { h: `Common problems and fixes`, p: [
      `Nothing seems to happen when you drag: make sure the picture has loaded, and on a touch screen draw with one finger directly on the image. The drawing area blocks scrolling, so scroll by touching outside it.`,
      `The crop box will not go outside the picture: this is deliberate. The box always stays within the image bounds.`,
      `The result is smaller than expected: the pixel size shown is the true output size. If you need more pixels, crop a smaller area less tightly or start from a larger original.`,
      `The photo is sideways in the preview: the orientation flag of some old files is wrong. Rotate it with the Photo Editor first, then crop.` ] },
  ],
  faq: [
    { q: `Can I crop to an exact pixel size?`, a: `Yes. After you draw a box, type the width or height in pixels in the fields above the picture. With a fixed shape selected, the other side follows automatically. To land on an exact size with a different shape, crop first and then use the Image Resizer.` },
    { q: `Does cropping reduce quality?`, a: `Cropping itself does not. The pixels you keep are unchanged. Saving as JPG or WebP applies compression, so use PNG if you need a lossless result.` },
    { q: `Can I crop several images at once?`, a: `Not in this version. Each image has its own crop area, so they are handled one at a time.` },
    { q: `Is the crop done on a copy?`, a: `Yes. Your original file is never changed.` },
    { q: `Why does the tool show a larger original than the preview?`, a: `The preview is scaled to fit your screen. The crop is applied to the full-size original.` },
  ],
};
