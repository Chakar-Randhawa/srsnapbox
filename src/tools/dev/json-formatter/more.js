export default {
  sections: [
    { h: `JSON in APIs, config files and logs`, p: [
      `APIs return JSON, so most developers meet it first as a response body. Pasting a response here makes the structure clear: which fields are objects, which are lists and how deep the nesting goes. Configuration files such as package.json, composer.json and many cloud settings are JSON too, and a formatter catches a stray comma before it breaks a deployment.`,
      `Two things trip people up. Some editors save a hidden byte order mark at the start of a file, which strict parsers reject with an error at the very first character. And some tools write JSON Lines, one separate JSON object on each line. That is not one valid JSON document, so a formatter reports an error after the first line. Format each line on its own, or wrap the lines in square brackets and add commas.` ] },
    { h: `When JSON is hidden inside a string`, p: [
      `If every quotation mark in your data is preceded by a backslash, the JSON was turned into a string and then placed inside other JSON. This is common in logs and in fields that carry a message body. To read it, copy the content without the outer quotation marks, remove the backslashes before the quotation marks and paste it here.`,
      `Escaped characters inside normal strings, such as a backslash and an n for a line break or a backslash and u followed by four digits for a special character, are correct JSON and are kept exactly as they are. The tree view shows the real text of each value, so it is a good way to check how a string will be read.` ] },
    { h: `Sorting, minifying and comparing`, p: [
      `Key order does not change the meaning of a JSON object, so two systems can produce the same data in different orders. Sorting keys at every level makes the text predictable, which is what you want before comparing two documents or committing a file to version control.`,
      `A practical workflow for finding what changed between two API responses is to format both with sorted keys, paste them into the Text Diff Checker and read only the real differences. For storage and transfer, use the minified form, and keep a formatted copy for people to read.` ] },
  ],
  faq: [
    { q: `Why does a file with many JSON objects on separate lines fail?`, a: `That layout is JSON Lines, which is not a single JSON document. Format one line at a time, or wrap all lines in square brackets with commas between them.` },
    { q: `Why is there an error at the very first character?`, a: `The file may start with a hidden byte order mark or with text before the first bracket. Delete everything before the opening brace or bracket.` },
  ],
};
