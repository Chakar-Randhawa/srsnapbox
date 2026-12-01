export default {
  sections: [
    { h: `Base64 compared with other encodings`, p: [
      `Hexadecimal also turns bytes into text, but it uses two characters per byte, so it doubles the size, while Base64 adds a third. Percent-encoding, used in web addresses, only escapes the few characters that are not allowed, so it is best for mostly-text values. Base64 is the compact choice for binary data and for hiding nothing at all: it only makes data safe to carry.`,
      `Base32 is used for human-typed codes such as authenticator keys, because it avoids look-alike letters. Base64 is the standard for email attachments, data URLs, certificates and tokens. Pick the encoding that matches the system you are talking to, not the one you like best.` ] },
    { h: `Using data URLs in web pages`, p: [
      `A data URL puts a small file directly into a page, for example an icon inside a CSS rule. It saves a network request, which can help for tiny images. For anything larger than a few kilobytes it usually hurts, because the file cannot be cached separately and Base64 makes it a third bigger. Compress images first with the Image Compressor, then decide whether embedding is worth it.`,
      `When you paste a data URL into the Base64 to file tab, the tool removes the prefix, decodes the bytes, detects the type and offers a download, which is a quick way to recover an image from a stylesheet or a saved web page.` ] },
    { h: `Security notes`, p: [
      `Basic authentication in HTTP sends name:password as Base64. That is only formatting, so it is unreadable to the eye but trivial to decode, and it must travel over an encrypted connection. Secrets in configuration files that are only Base64-encoded are not protected. Treat them as plain text and store them in a proper secrets system.`,
      `Be careful with decoded content from unknown sources. A decoded file can be anything, including a program. The tool only offers a download and never opens or runs the content.` ] },
  ],
  faq: [
    { q: `Why does my decoded text show strange symbols?`, a: `The data is probably not text. It may be an image or another file. Use the Base64 to file tab and download it.` },
    { q: `Why do some Base64 strings end with equals signs?`, a: `They are padding that makes the length a multiple of four. URL-safe variants often leave them out, and the tool accepts both.` },
  ],
};
