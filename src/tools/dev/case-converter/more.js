export default {
  sections: [
    { h: `Cleaning up names and data`, p: [
      `Lists copied from spreadsheets and forms often arrive with mixed capitalisation, such as JOHN SMITH, john smith and John smith in one column. Convert them to title case to make them consistent before you import or print them. Remember that names such as McDonald or van der Berg, and abbreviations such as NASA, may need hand-fixing after an automatic change.`,
      `Convert one block of text at a time and check the result. Use Tidy spaces first if the text came from a PDF or an email, because extra spaces and line breaks can affect how words are split.` ] },
    { h: `Moving between code conventions`, p: [
      `When you rename a field from a database style to an API style, convert the names between snake_case and camelCase. Paste one name or many lines. Each line is converted on its own only when you convert one at a time, so for lists, convert each line separately or use a code editor with multi-cursor editing.`,
      `The converter splits on spaces, underscores, hyphens, dots and capital letters inside names. Numbers are kept with their word boundaries, so version2 becomes version_2 in snake case. Check names that include numbers.` ] },
    { h: `Accessibility and readability`, p: [
      `Text in all capitals is harder to read and is often read letter by letter by screen readers, so avoid it for long passages. It is fine for short labels. Sentence case is easier on the eye for headings and buttons, and it is the style many design systems now recommend.`,
      `Use real capital letters in the text instead of styling with the all-caps feature of a design tool when the text will be read aloud or copied, because copied text may then lose its intended form.` ] },
  ],
  faq: [
    { q: `Why did my abbreviation become lower case?`, a: `Case styles treat every word the same. Fix abbreviations such as NASA or PDF by hand after converting.` },
    { q: `Can it convert many lines at once?`, a: `It converts the whole text as one block. For lists where every line must stay separate, convert each line, or use Tidy spaces and a text editor for line-by-line work.` },
  ],
};
