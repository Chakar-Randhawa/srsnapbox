export default {
  slug: 'json-errors-explained', title: 'JSON errors explained: the 10 mistakes that break your JSON', readMinutes: 7,
  description: 'Trailing commas, single quotes, comments and more. Each common JSON mistake with a bad example, the fix, and how to find it fast.',
  date: '2026-11-22', tools: ['json-formatter', 'text-diff', 'base64-tool', 'jwt-decoder'],
  sections: [
    { h: `Why JSON is strict`, p: [
      `JSON is a small, simple format, and every program that reads it follows the same strict rules. That is exactly why it works everywhere, and it is also why one extra comma can stop an application from starting. Most errors come from text that is almost JSON, copied from code, documentation or a debugger. Here are the ten mistakes that cause nearly all of them.`,
      `You can paste any of the examples below into the JSON Formatter to see the exact line and column it reports.` ] },
    { h: `1. A trailing comma`, p: [
      `A comma after the last item is allowed in JavaScript but not in JSON.`,
      { code: `{ "name": "Ana", "age": 30, }` },
      `Remove the comma after 30. The same applies to lists: no comma after the last item.` ] },
    { h: `2. Single quotes`, p: [
      `JSON strings and keys must use double quotes.`,
      { code: `{ 'name': 'Ana' }` },
      `Change every single quote that surrounds a key or a string to a double quote. If a string contains a double quote, escape it with a backslash.` ] },
    { h: `3. Keys without quotes`, p: [
      `In JavaScript an object may be written with bare keys. JSON requires quotes around every key.`,
      { code: `{ name: "Ana" }` },
      `Write "name" with double quotes.` ] },
    { h: `4. Comments`, p: [
      `JSON has no comments, neither with two slashes nor with slash and star. Configuration files that allow comments are using a relaxed variant such as JSONC.`,
      { code: `{ // user\n  "name": "Ana" }` },
      `Remove the comment. The JSON Formatter has a repair button that removes comments, trailing commas and quote problems and tells you what it changed.` ] },
    { h: `5. A missing comma or colon`, p: [
      `Between two items there must be a comma, and between a key and its value there must be a colon.`,
      { code: `{ "a": 1 "b": 2 }` },
      `Add the comma after 1. The reported position is usually the start of the second item, because that is where the parser realises something is wrong.` ] },
    { h: `6. A bracket that is never closed`, p: [
      `Every opening brace and bracket needs a matching closing one. When one is missing, the parser reaches the end of the text and reports that it ended too early.`,
      { code: `{ "items": [1, 2, 3 }` },
      `Here the list is not closed before the object ends. Format your data with indentation and look for the place where the nesting stops matching.` ] },
    { h: `7. A raw line break inside a string`, p: [
      `A string must stay on one line. To include a line break, write a backslash and the letter n.`,
      { code: `{ "text": "first line\nsecond line" }` },
      `Written with a real line break inside the quotes, the text above is invalid. Replace the break with the two characters backslash and n.` ] },
    { h: `8. Invalid numbers and values`, p: [
      `Numbers cannot start with a zero unless they are exactly zero, cannot end with a decimal point and cannot have a plus sign. The words NaN, Infinity and undefined do not exist in JSON, and true, false and null must be lower case.`,
      { code: `{ "id": 007, "ratio": .5, "ok": True }` },
      `Write 7, 0.5 and true. For values that have no JSON form, use null or a string.` ] },
    { h: `9. Bad escapes and hidden characters`, p: [
      `A backslash inside a string must be followed by a valid escape: quote, backslash, slash, b, f, n, r, t or u with four hexadecimal digits. A Windows path such as C:\\Users must be written with doubled backslashes. Files saved with a byte order mark at the start fail at the very first character, so delete everything before the first brace.` ] },
    { h: `10. More than one JSON document`, p: [
      `Two objects one after another are not valid as one document. JSON Lines files, with one object on each line, hit this problem all the time.`,
      { code: `{ "a": 1 }\n{ "a": 2 }` },
      `Put the objects in a list with commas between them, or process each line on its own.` ] },
    { h: `How to find mistakes fast`, p: [
      `Do not read the whole file looking for the problem. Paste it into the JSON Formatter, read the line and column it reports, look at the highlighted line and fix that one thing. Then check again, because a parser stops at the first error and there may be more. When a configuration file keeps breaking, validate it before every change you deploy.` ] },
  ],
  faq: [
    { q: `Can JSON have comments?`, a: `No. Standard JSON has no comments. Some tools accept JSONC or JSON5, which allow them, but a strict parser will reject those files.` },
    { q: `Why does my error say unexpected token at position 0?`, a: `The file may start with a byte order mark or with text before the first bracket. Delete everything before the opening brace or bracket.` },
  ],
};
