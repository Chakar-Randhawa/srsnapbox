export default {
  slug: 'photo-editor', icon: 'editor', title: 'Photo Editor: Rotate, Flip and Adjust',
  short: 'Rotate, flip and fine-tune brightness, contrast and colour with a live preview.',
  description: 'Rotate, flip and adjust photos online. Brightness, contrast, saturation, black and white and sepia with live preview. Free, private, no upload.',
  keywords: ['rotate image', 'flip image', 'adjust brightness contrast', 'black and white photo', 'online photo editor'],
  sections: [
    { h: `The quick fixes most photos need`, p: [
      `Most photos do not need a full editing suite. They need to be turned the right way up, brightened a little, given a touch more contrast or converted to black and white. This tool puts those few controls in front of you with a live preview, so you can fix a picture in under a minute and download the result.`,
      `The work is done in your browser, on your device. Your photo is not uploaded, and nothing is stored once you close the page.` ] },
    { h: `Rotate and flip`, p: [
      `Rotate left and right turn the picture in steps of 90 degrees. They fix photos that were taken in the wrong orientation or scanned sideways. Flip horizontal mirrors the picture left to right, which is useful for selfies that you want to read correctly, or for lining up a design. Flip vertical turns it upside down in a mirror sense.`,
      `The rotation is applied to the actual pixels when you download, so the file appears correctly in every program, with no dependence on hidden orientation flags that some programs ignore.` ] },
    { h: `Brightness, contrast and saturation`, p: [
      `Brightness lightens or darkens the whole picture evenly. Contrast increases or reduces the gap between dark and light areas: more makes a flat, hazy photo punchier, less softens a harsh one. Saturation controls colour intensity, from washed-out through natural to vivid, and at the far negative end it removes colour.`,
      `Make small moves. Edits of 10 to 20 points on the sliders usually look natural, and extreme settings tend to lose detail in the brightest and darkest areas. Because adjustments are applied together, change one slider at a time and look at the result before moving to the next.` ] },
    { h: `Black and white, sepia and presets`, p: [
      `Black and white removes colour using a weighting that follows how the eye perceives brightness, so green and yellow areas do not turn unnaturally dark. Warm sepia gives a brown, vintage tone. Combine either with contrast for a classic look.`,
      `Presets are quick starting points: Black and white, Vivid, Warm and Soft. Pick one and then adjust the sliders to taste. Your rotation and flips stay when you switch presets, and Original resets the colour changes.` ] },
    { h: `Output and quality`, p: [
      `Save in the original format or choose JPG, PNG or WebP. JPG is the compact choice for photos, PNG keeps every pixel exactly, and WebP is small and modern. The preview is shown at screen size for speed, but the saved picture is made from the full-size original, so you keep every pixel of detail.`,
      `Camera and location data from the original are not carried into the edited file. The new file has -edited added to its name, and your original remains untouched.` ] },
    { h: `Common problems and fixes`, p: [
      `The photo looks different in another program: colour profiles are not preserved, and the edited file is saved in standard colour. For colour-critical print work, use a dedicated editor.`,
      `The preview is slow on a large photo: the live preview works at a reduced size, but a very old phone may still lag. Make your changes, then save.`,
      `The file is larger than before: switching from JPG to PNG makes files larger. Keep JPG for photographs.`,
      `The image will not open: your browser could not read the format. Convert HEIC photos to JPG first.` ] },
  ],
  faq: [
    { q: `Does rotating reduce the quality?`, a: `No. Rotating by 90 degrees moves pixels without changing them. Saving as JPG compresses once, so use PNG if you need lossless output.` },
    { q: `Can I crop here?`, a: `No. Use the Image Cropper for that, then bring the result here for adjustments.` },
    { q: `Can I undo a change?`, a: `Move a slider back to zero, press the Original preset or reload the file. Your original is never altered.` },
    { q: `Is my photo uploaded?`, a: `No. All processing happens in your browser.` },
    { q: `Does it apply filters like Instagram?`, a: `No. It offers a few simple colour controls and tones, without heavy effects.` },
  ],
};
