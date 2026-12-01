export default {
  slug: 'json-formatter', icon: 'json', title: 'JSON Formatter and Validator',
  short: 'Format, validate and repair JSON, with the exact line and column of any mistake.',
  description: 'Format, minify and validate JSON online. Get the exact line and column of errors, fix common mistakes like trailing commas, and browse a tree view. Private, in your browser.',
  keywords: ['json formatter', 'json validator', 'json beautifier', 'fix json', 'json viewer', 'json minify'],
  sections: [
    { h: `What this tool does`, p: [
      `Paste JSON and the tool checks it as you type. If it is valid, you get a neatly indented version, counts of keys, objects and arrays, and a collapsible tree to explore it. If it is not valid, you get the exact line and column of the first mistake, the line itself with a marker under the problem, and a plain-language reason such as expected a comma or colon, or a trailing comma that JSON does not allow.`,
      `You can choose two spaces, four spaces, a tab or no indentation at all (minified), sort every key alphabetically, open a file from your computer, and download or copy the result. Everything runs in your browser, so configuration files, API responses and anything else you paste stay on your device.` ] },
    { h: `Why JSON is stricter than it looks`, p: [
      `JSON looks like a JavaScript object, but it is a much smaller format with firm rules. Keys and strings must use double quotes, never single quotes. There are no comments. The last item in a list or object cannot be followed by a comma. Numbers cannot start with a zero unless the number is just zero, cannot end with a decimal point and cannot use a plus sign. Only true, false and null are allowed as words, and they must be lower case.`,
      `Most JSON errors come from copying something that is almost JSON: a config file with comments, an object printed by a debugger, or a snippet from documentation with a trailing comma. The error message of a typical parser is often vague about where the problem is. This tool uses its own checker so the position and reason are always shown.` ] },
    { h: `Fix common mistakes in one click`, p: [
      `When the input has the usual copy-and-paste problems, press Fix common mistakes. The tool removes line comments and block comments, deletes trailing commas, converts single-quoted strings to double-quoted strings and adds quotes to bare keys such as name: in front of a value. It then tells you what it changed, for example two comments removed and three single-quoted strings converted, so you can check the changes make sense.`,
      `This repair is deliberately conservative. It does not guess missing brackets or invent values. If something else is wrong, the error message still points to it. Always read the repaired text before using it, because a repair can only fix the form of JSON and cannot know what you meant.` ] },
    { h: `Formatting for people and for machines`, p: [
      `Indented JSON is for reading and reviewing. Minified JSON, with no spaces or line breaks, is smaller and is what you usually send over a network or store in a database. The Minify option shows how much shorter a payload becomes. Sorting keys is useful when you compare two JSON files, because identical data then produces identical text, and the Text Diff Checker can show the real differences.`,
      `Formatting never changes the data. Order of array items is always kept. Key order is kept unless you ask for sorting. One thing to know: JSON numbers are read by this page as JavaScript numbers, so integers larger than 9,007,199,254,740,991 can lose precision. If you work with very large identifiers, keep them as strings.` ] },
    { h: `Typical uses`, p: [
      `Developers check API responses and webhook payloads, tidy configuration files such as package.json and tsconfig, and validate test data before committing it. Analysts open exported data and browse the structure in the tree view. Support teams read logs that contain JSON strings and need to see the shape quickly.`,
      `A good habit is to validate JSON before it goes anywhere important. A single missing comma in a config file can stop an application from starting, and the error shown by the application is often far less helpful than the message you get here.` ] },
    { h: `Limits and troubleshooting`, p: [
      `The input box checks files up to about two megabytes as you type. Larger files are not checked on every keystroke, so a Validate button appears. Very large files, hundreds of megabytes, are better handled by a command line tool such as jq, because a browser tab has limited memory.`,
      `If a repaired file still fails, look at the reported line. Common remaining causes are a missing closing bracket, a stray character at the end of the file, text before the first bracket, or special characters in a string that need an escape such as a backslash before a quotation mark.` ] },
  ],
  faq: [
    { q: `Is my JSON sent to a server?`, a: `No. It is parsed and formatted in your browser, so private data and secrets in the file do not leave your device.` },
    { q: `Why does JSON not allow comments?`, a: `The format was designed to be minimal and easy for any program to read. If you need comments, formats such as JSONC or YAML allow them. The repair button removes comments so the data becomes valid JSON.` },
    { q: `What does sort keys do?`, a: `It reorders object keys alphabetically at every level. Arrays keep their order. It makes two versions of the same data easy to compare.` },
    { q: `Can it handle very large files?`, a: `Files of a few megabytes work well. For files of hundreds of megabytes use a command line tool, because browsers limit how much memory a page can use.` },
    { q: `Is JSON the same as a JavaScript object?`, a: `No. JSON is a text format with stricter rules: double-quoted keys and strings, no comments, no trailing commas and no functions or undefined values.` },
  ],
};
