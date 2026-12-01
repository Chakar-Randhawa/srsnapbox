export default {
  slug: 'base64-tool', icon: 'base64', title: 'Base64 Encode and Decode',
  short: 'Convert text or any file to Base64 and back, with URL-safe, padding and file options.',
  description: 'Base64 encode and decode text and files online. Supports UTF-8, URL-safe Base64, data URLs and saving decoded files. Runs in your browser, nothing is uploaded.',
  keywords: ['base64 encode', 'base64 decode', 'base64 to file', 'image to base64', 'url safe base64'],
  sections: [
    { h: `What Base64 is`, p: [
      `Base64 is a way to write any data, including images, documents and encrypted bytes, using only 64 plain characters: the letters A to Z and a to z, the digits 0 to 9, plus and slash. Because the result is ordinary text, it can travel through systems that were built for text only, such as email bodies, JSON documents, HTML pages and URLs, without being damaged.`,
      `Every three bytes of data become four characters. That makes Base64 about a third larger than the original, and a final equals sign or two is added as padding when the length does not divide evenly. Base64 is an encoding, not encryption. Anyone can decode it, so it never protects secrets.` ] },
    { h: `Encoding and decoding text`, p: [
      `Choose Encode and type text, or choose Decode and paste Base64. The result updates as you type. Text is converted as UTF-8, which means accents, Urdu, Arabic, Chinese and emoji all round trip correctly. Many simple Base64 tools fail here because they only handle basic Latin characters.`,
      `The Swap button moves the result into the input and switches direction, which is handy for checking that a value encodes and decodes back to the same text. If the Base64 is valid but the data is not text, for example when it holds an image, the tool tells you so and points you to the file tab.` ] },
    { h: `URL-safe Base64, padding and line wrapping`, p: [
      `Standard Base64 uses plus and slash, which have special meaning in URLs. The URL-safe variant replaces them with minus and underscore so the text can sit in a web address or a filename. JSON Web Tokens use this variant and usually leave off the padding equals signs, which you can do with the padding option.`,
      `The wrap option breaks the output into lines of 76 characters, the form used by MIME email and some older systems. When decoding, the tool accepts any of these variants: URL-safe or standard, with or without padding, with or without line breaks and spaces.` ] },
    { h: `Files and images`, p: [
      `On the file tab, choose any file and get its Base64 text. Tick the data URL option to add a prefix such as data:image/png;base64, so the result can be used directly in an HTML image tag or a CSS background. This is useful for small icons embedded in a page, but avoid it for large images, because the text is a third larger than the file and cannot be cached separately by the browser.`,
      `On the Base64 to file tab, paste Base64 or a data URL. The tool recognises common types from their first bytes, including PNG, JPEG, GIF, WebP, PDF and ZIP, shows a preview for images and lets you download the file with the right extension.` ] },
    { h: `Where Base64 is used`, p: [
      `Email attachments are sent as Base64. API fields that carry binary data, such as a profile photo in a JSON request, often use it. HTTP basic authentication sends a name and password as Base64, which is why it must only be used over secure connections. Certificates and keys in PEM files are Base64 between header lines, and many cryptographic values are displayed this way.`,
      `If you see a long string of letters and digits ending in one or two equals signs, it is very often Base64. Decoding it is a quick way to understand what a system is sending, as long as you remember that you are looking at data, not a safe place to hide it.` ] },
    { h: `Troubleshooting`, p: [
      `The message that the text is not valid Base64 usually means a character crept in from copying: a quotation mark, a space inside the text, or a line from a different part of a document. Remove anything that is not part of the encoded value.`,
      `If decoding shows odd symbols, the data is probably not text. Use the file tab. If a decoded file will not open, check whether the Base64 was cut short, which also changes the last characters.` ] },
  ],
  faq: [
    { q: `Is Base64 encryption?`, a: `No. It is a reversible encoding that anyone can decode in a second. Never use it to hide passwords or private data.` },
    { q: `Why does Base64 make data bigger?`, a: `Every three bytes become four characters, so the result is about 33 percent larger than the original.` },
    { q: `What is URL-safe Base64?`, a: `A variant that uses minus and underscore instead of plus and slash, so it can be used in web addresses and filenames. JWTs use it.` },
    { q: `Can I decode Base64 to an image?`, a: `Yes. Use the Base64 to file tab. Paste the text or a data URL, check the preview and download the image.` },
    { q: `Is my data uploaded?`, a: `No. Encoding and decoding happen in your browser. Files you choose are read on your device only.` },
  ],
};
