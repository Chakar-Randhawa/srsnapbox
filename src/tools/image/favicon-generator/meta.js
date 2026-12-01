export default {
  slug: 'favicon-generator', icon: 'favicon', title: 'Favicon Generator',
  short: 'Turn any logo into a complete favicon pack: ICO, PNG sizes, Apple touch icon and web manifest.',
  description: 'Generate a full favicon pack from an image: favicon.ico, 16 and 32 px PNGs, Apple touch icon, Android icons and a web manifest. Free and private.',
  keywords: ['favicon generator', 'create favicon from image', 'favicon ico maker', 'apple touch icon', 'site icon generator'],
  sections: [
    { h: `What a favicon pack contains`, p: [
      `A favicon is the small icon that appears in browser tabs, bookmarks, history and search results. Modern sites need more than one file, because different devices ask for different sizes. This tool turns a single image into the full set and bundles it as a ZIP.`,
      `The pack contains favicon.ico with 16, 32 and 48 pixel versions inside, separate 16 and 32 pixel PNGs, a 180 pixel Apple touch icon for iPhones and iPads, 192 and 512 pixel icons for Android and installable web apps, and a site.webmanifest file that references them. A block of HTML is also provided to paste into your page head.` ] },
    { h: `Start with a good source image`, p: [
      `The best source is a square image of at least 512 by 512 pixels with a simple design. Favicons are shown tiny, often 16 pixels across, so fine detail disappears. A bold shape, a single letter or a simplified version of your logo will read far better than a detailed illustration or a long wordmark.`,
      `If your logo is wide, consider using only its symbol. Choose Show the whole image to keep everything, or Fill the square to crop the edges and make the design larger inside the icon.` ] },
    { h: `Padding, shape and background`, p: [
      `Padding adds space around the artwork. A little, such as 8 percent, stops the design touching the edge, which looks cramped on small icons and gets clipped by some devices. Rounded corners give the icon a softer, app-like look, and you can set the amount from square up to fully round.`,
      `A solid background is optional. Transparent backgrounds suit tabs on both light and dark browser themes if your artwork works on both. If it does not, add a background colour. The Apple touch icon is always filled, because iOS does not display transparency well, and it uses white if you chose no background.` ] },
    { h: `Installing the files`, p: [
      `Upload the extracted files to the root folder of your website, so that /favicon.ico opens in a browser. Then paste the provided link tags into the head section of your pages. Single-page apps and frameworks usually have a public or static folder for these files and a layout file for the tags.`,
      `Browsers cache favicons aggressively. After you change an icon you may need to clear the cache or open the site in a private window to see the new version. Search engines refresh their copy on their own schedule, which can take days.` ] },
    { h: `How the files are made`, p: [
      `Each size is drawn separately from your original rather than by shrinking one master icon, so small sizes are rendered directly with smooth scaling. The ICO file is built from PNG images, a format all current browsers accept, and the three sizes inside let each device pick the closest one.`,
      `Everything is created in your browser. Your logo is not uploaded, which is helpful when it is unreleased work for a client.` ] },
    { h: `Common problems and fixes`, p: [
      `The icon looks blurry at 16 pixels: simplify the artwork. Thin lines and small text cannot be shown at that size.`,
      `The old icon still appears: clear your browser cache or use a private window, and check that the old file was replaced and not just added next to it.`,
      `The Apple icon has a black corner: use a solid background or let the tool fill it in white, since iOS does not handle transparency in touch icons.`,
      `The manifest name is wrong: edit the site name field before building, or open site.webmanifest in a text editor.` ] },
  ],
  faq: [
    { q: `What size should my source image be?`, a: `Square and at least 512 by 512 pixels. A bigger image is fine, as each size is drawn from the original.` },
    { q: `Do I still need favicon.ico?`, a: `Most modern browsers use PNG or SVG icons, but favicon.ico is still requested by many tools and crawlers, so it is worth having.` },
    { q: `Can I use an SVG logo?`, a: `If your browser can open it as an image, yes. The pack is made of raster icons, so an SVG is rendered to pixels first.` },
    { q: `Is my logo uploaded?`, a: `No. The icons are created in your browser.` },
    { q: `What is the web manifest for?`, a: `It tells phones which icons to use when your site is added to a home screen or installed as an app.` },
  ],
};
