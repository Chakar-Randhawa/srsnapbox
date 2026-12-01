export default {
  slug: 'qr-code-generator', icon: 'qr', title: 'QR Code Generator',
  short: 'Make QR codes for links, text, Wi-Fi, email or phone numbers and download them as PNG or SVG.',
  description: 'Create free QR codes for links, text, Wi-Fi, email, phone, SMS and contact cards. Choose colours, size and error correction, and download PNG or SVG. No sign-up, no tracking.',
  keywords: ['qr code generator', 'wifi qr code', 'create qr code free', 'qr code svg', 'url to qr code'],
  sections: [
    { h: `What you can make`, p: [
      `The QR Code Generator creates codes for web addresses and plain text, for joining a Wi-Fi network, for starting an email to a chosen address with a subject and message, and for dialling a phone number. The code appears as you type, and you can download it as a PNG image or as an SVG that stays sharp at any size.`,
      `These are static codes. The information is written directly into the pattern. There is no account, no redirect through anyone else's server, no tracking and no expiry, so a code you print today will keep working as long as the address or network behind it does.` ] },
    { h: `Wi-Fi codes`, p: [
      `A Wi-Fi code lets guests join your network by scanning it with a phone camera, with no password to read out. Enter the network name, the password and the security type, which for most home routers is WPA or WPA2. Tick Hidden network if the name is not broadcast. Special characters in the name or password are escaped automatically, so passwords containing semicolons, commas or colons work.`,
      `Anyone who scans the code gets the password, so share it only where you would share the password. Printing it on a card in a cafe is fine. Posting it in public view for a private network is not.` ] },
    { h: `Size, border and error correction`, p: [
      `Error correction lets a code survive dirt, folds or a logo placed over it. Low restores about 7 percent of damaged data and makes the smallest, simplest code. Medium, at 15 percent, is a good default. Quartile and High restore 25 and 30 percent and make denser patterns. Choose the level to match where the code will live: High for stickers and outdoor signs, Low or Medium for screens.`,
      `The quiet border around the pattern is part of the standard, and four modules is the recommended minimum. Scanners use it to find the edges of the code, so avoid shrinking it to zero unless the code will sit on a plain surface with plenty of space around it.`,
      `For print, download the SVG: it scales without blur. For screens and documents, the PNG is convenient. Choose a size larger than you need, since shrinking is easy and enlarging is not.` ] },
    { h: `Colours and contrast`, p: [
      `Scanners need strong contrast. The safest choice is a dark code on a light background. The tool warns you when the colours are too similar, and when you use a light code on a dark background, which some scanners cannot read. Brand colours work well if the code colour is clearly darker than the background.`,
      `Always test the finished code with at least two phones before printing a thousand flyers.` ] },
    { h: `Good practice for printed codes`, p: [
      `Print a code no smaller than about two centimetres square, and larger if people will scan from a distance. A useful rule of thumb is a distance-to-size ratio of about ten to one. A code to be scanned from one metre should be roughly ten centimetres wide.`,
      `Put a short line of text beside the code that says what it does, such as Scan to join our Wi-Fi. People are cautious about unknown codes, and a label makes scanning feel safe. Use short web addresses where you can, because shorter data makes a simpler code that scans faster.` ] },
    { h: `Common problems and fixes`, p: [
      `The code will not scan: check contrast, keep the quiet border, make it larger or raise the error-correction level, and avoid placing it on a curved or glossy surface.`,
      `A message says there is too much data: QR codes hold a limited amount, and higher error-correction levels hold less. Shorten the text or lower the level.`,
      `Non-English text looks wrong after scanning: the tool encodes text as UTF-8, which modern phones read correctly. Very old scanner apps may not.` ] },
  ],
  faq: [
    { q: `Do the QR codes expire?`, a: `No. They are static and contain the data itself, so they work as long as what they point to exists.` },
    { q: `Can I add a logo?`, a: `Not in this version. If you add one yourself in an image editor, use High error correction and test the result.` },
    { q: `Is it free for commercial use?`, a: `Yes. There is no watermark, and the codes belong to you.` },
    { q: `Is anything sent to a server?`, a: `No. The code is generated in your browser, so your links and Wi-Fi password stay private.` },
    { q: `PNG or SVG?`, a: `SVG for print and anything that may be enlarged. PNG for documents and screens.` },
  ],
};
