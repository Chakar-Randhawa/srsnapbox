export default {
  sections: [
    { h: `Common things people hide`, p: [
      `Faces of bystanders and children, vehicle licence plates, house numbers and street names, addresses and barcodes on parcels, names on badges, phone numbers and email addresses in screenshots, account numbers and card details, passwords visible on screens, and personal messages in chat screenshots.`,
      `Before you post any screenshot, scan it from top to bottom for these. Notifications, tab titles and recent-file lists often reveal more than the part of the screen you meant to share.` ] },
    { h: `How the effects work`, p: [
      `Pixelation shrinks the selected area into a coarse grid and enlarges it again without smoothing, which produces visible blocks. Blur does the same with smoothing, repeated at two scales, to create a soft haze. Both effects are applied to the pixels in the file, which means the finished picture does not contain the original detail underneath.`,
      `The strength setting is relative to the width of the picture, so a picture saved at full size matches the preview you worked on, however large the original is.` ] },
    { h: `Why solid boxes are safer`, p: [
      `Light blur keeps much of the structure of the original, and software can sometimes sharpen or compare patterns to recover it. Heavy pixelation of text, with letters collapsed into a few blocks, has been reversed in experiments, particularly when the font and layout are known. A solid black box has no structure to analyse.`,
      `Use the strongest effect that still suits your picture, and a solid box where recovery would cause harm.` ] },
    { h: `Respecting people in photos`, p: [
      `Hiding faces is a courtesy and sometimes a rule. Many schools, clubs and workplaces expect it, and in some places, publishing recognisable pictures of people without consent carries legal risk. If you are unsure, ask permission or hide the face.`,
      `Remember that you also decide what to share about yourself. Hide your own number plate or house number if you post pictures of your home.` ] },
  ],
  faq: [
    { q: `Can someone remove the blur later?`, a: `Not by simply undoing it, because the original pixels are not stored in the file. Strong effects are hard to reverse, and a solid box cannot be reversed.` },
    { q: `Can I blur a face in a group photo only?`, a: `Yes. Draw a box around only that face and leave the rest.` },
  ],
};
