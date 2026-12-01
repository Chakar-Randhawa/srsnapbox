export default {
  sections: [
    { h: `Why a favicon matters`, p: [
      `A favicon is small but carries a lot of trust. It helps people find your tab among many, makes bookmarks recognisable and gives your site a finished feel. A site without one shows a generic globe or a blank square, which can look unfinished or unprofessional. It also appears in some search results on mobile, next to your page title.`,
      `Because the icon is so small, clarity beats cleverness. A recognisable shape or letter in your brand colour does more than a detailed picture.` ] },
    { h: `Design guidelines for tiny icons`, p: [
      `Use a bold, simple symbol. Limit yourself to two or three colours. Make sure the icon works on both light and dark backgrounds, since browser themes vary. Avoid thin strokes and tiny text. Test the icon at 16 pixels by looking at the small preview, and if it is not recognisable there, simplify the design.`,
      `Strong contrast against the background keeps the icon visible in a crowded row of tabs. A white symbol on a coloured square is a safe pattern that works everywhere.` ] },
    { h: `Platform notes`, p: [
      `iOS uses the 180 pixel touch icon when someone adds your site to the home screen, and rounds the corners itself, so supply a square image. Android and installed web apps read the manifest and use the 192 and 512 pixel icons. Windows pinned sites and other uses may ask for other sizes, but the pack covers what the vast majority of browsers and devices request today.`,
      `If you use a framework that generates icons automatically, you can still use these files by placing them in its public folder.` ] },
    { h: `Testing after you publish`, p: [
      `Open your site in a private window and look at the tab. Add it to a phone home screen and check the icon. Visit yourdomain/favicon.ico directly to confirm that the file is served. If you use a content delivery network, purge its cache after you upload new icons, and be patient with search engines, which refresh icons slowly.`,
      `Keep your source image and the settings you chose, so you can regenerate the pack if your brand changes.` ] },
  ],
  faq: [
    { q: `Can I use a photo as a favicon?`, a: `You can, but photos rarely read well at 16 pixels. A cropped, high-contrast detail works best.` },
    { q: `Does the tool create an SVG favicon?`, a: `No. The pack contains raster icons, which work across all current browsers.` },
  ],
};
