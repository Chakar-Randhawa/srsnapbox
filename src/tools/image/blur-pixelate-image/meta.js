export default {
  slug: 'blur-pixelate-image', icon: 'blur', title: 'Blur and Pixelate Image',
  short: 'Hide faces, plates and details by blurring, pixelating or covering areas of a photo.',
  description: 'Blur or pixelate parts of an image to hide faces, licence plates or private details. Use a solid box for sensitive data. Free, private, in your browser.',
  keywords: ['blur image', 'pixelate image', 'blur face in photo', 'hide license plate', 'censor image online'],
  sections: [
    { h: `What this tool is for`, p: [
      `Photos often capture more than you intend to share: a passer-by's face, a licence plate, a house number, an address on a parcel, a name on a screen. This tool lets you drag over those areas and hide them with a blur, a pixelation or a solid black box. The preview shows the true effect as you work, and you download the full-resolution result.`,
      `Everything runs in your browser. The picture you are trying to protect is never uploaded to anyone.` ] },
    { h: `Blur, pixelate or solid?`, p: [
      `Pixelate replaces an area with large, visible blocks. It is instantly recognisable as censoring, which is often the point. Blur softens the area into a smooth haze that looks more natural. Both have a strength setting, which scales with the size of the picture, so a result at preview size matches the full-size file.`,
      `A solid black box removes the information completely. If it matters that nobody can recover the content, use it. This matters because blur and pixelation are not always permanent. Software can sometimes reconstruct readable text or recognisable faces from lightly blurred or coarsely pixelated areas, especially with a strong effect missing. For account numbers, passwords, ID numbers and anything legally sensitive, use the solid box.` ] },
    { h: `Getting a good result`, p: [
      `Cover the whole object, not just part of it. A face that is blurred only around the eyes can still be recognised. Draw the box generously around plates and text, and increase the strength until you cannot make out any detail at all.`,
      `Check the whole picture again for things you missed: reflections in glass, text on a screen in the background, a second plate in the distance, a name tag, a letter on a table. It is easy to hide the obvious item and overlook the incidental one.`,
      `Use Undo to remove the last area, and keep drawing areas as needed. The counter shows how many you have hidden.` ] },
    { h: `Faces and people`, p: [
      `You can legally and politely protect bystanders. When a photo shows people who did not agree to appear in it, such as children at a school event or customers in a shop, hiding their faces before posting is considerate and often a requirement of an organisation's policy.`,
      `Blurring someone's face does not always make them unidentifiable. Clothing, tattoos, location and context can still identify them to people who know them. Think about the whole picture.` ] },
    { h: `Saving`, p: [
      `Choose PNG for an exact result or JPG for smaller files. The hidden areas are baked into the pixels, so the saved picture contains no copy of what was underneath. The file is redrawn, so camera and location data from the original is not carried over.`,
      `Your original stays untouched, and the new file has -hidden added to its name.` ] },
    { h: `Common problems and fixes`, p: [
      `I cannot draw on my phone: draw with a single finger inside the picture. Scrolling is disabled over the image, so touch outside it to scroll.`,
      `The effect looks too weak: raise the strength, or switch to Pixelate, or use the solid box.`,
      `Boxes landed in the wrong place: use Undo and draw them again. Boxes are placed by position on the preview, and the result matches at full size.`,
      `Large images are slow: very large pictures take a moment to render when you save, so wait for the download to start.` ] },
  ],
  faq: [
    { q: `Is blurring text safe?`, a: `Not always. Strong blur or pixelation reduces the risk but can sometimes be partly reversed. Use the solid black box for sensitive information.` },
    { q: `Can I blur several areas?`, a: `Yes. Draw as many areas as you need, and use Undo for the latest one.` },
    { q: `Does it detect faces automatically?`, a: `No. You choose each area yourself, which means nothing is guessed or sent to any service.` },
    { q: `Will the original quality be kept?`, a: `Yes, at full resolution. Choose PNG for no additional compression.` },
    { q: `Can I blur video?`, a: `No. This tool handles still images only.` },
  ],
};
