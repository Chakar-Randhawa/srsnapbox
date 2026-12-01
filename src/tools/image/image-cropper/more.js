export default {
  sections: [
    { h: `Cropping for social media and profiles`, p: [
      `Platforms crop pictures automatically, and not always where you would choose. Cropping to the right shape first lets you decide what stays in view. Profile pictures are usually shown as squares or circles, so choose 1:1 and keep the face well inside the box, because circular masks cut the corners. Landscape cover images work well at 16:9 or 3:1 depending on the platform, and vertical stories use 9:16.`,
      `Check the current size guidance of the platform, as these change over time, and treat the shapes here as dependable starting points.` ] },
    { h: `Cropping documents and screenshots`, p: [
      `Cropping is also the simplest way to remove things you do not want to share from a screenshot: a notification, a browser bar with your tabs, a name in a corner. Draw the box around only the part you need.`,
      `Cropping a document photo to the paper edges removes the table around it and makes the page look like a scan. Take the original photo slightly wider than the page so you do not need to cut into the text.` ] },
    { h: `Keeping quality`, p: [
      `Cropping discards pixels outside the box, and the pixels inside stay exactly as they were. The cropped file is therefore smaller in dimensions but has the same sharpness per pixel as the original. The only quality loss comes from saving in a lossy format, which you avoid by choosing PNG.`,
      `If you need a particular size afterwards, resize the cropped result. Resize after cropping, not before, so you work from the most detailed pixels.` ] },
    { h: `Precision tips`, p: [
      `For fine adjustments, draw the box roughly and then drag it into place. Because the preview is scaled to your screen, large images are cropped at a precision of about one preview pixel, which is several real pixels on a very large photo. For work needing single-pixel accuracy, use a desktop editor.`,
      `Select Reset to clear the box and start again without reloading the image.` ] },
  ],
  faq: [
    { q: `Can I rotate while cropping?`, a: `Rotate first with the Photo Editor, then crop the result.` },
    { q: `Will the cropped image keep transparency?`, a: `Yes, if you save as PNG or WebP. JPG fills transparent areas with white.` },
  ],
};
