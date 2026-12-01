export default {
  slug: 'case-converter', icon: 'case', title: 'Case Converter',
  short: 'Change text to upper, lower, title, sentence, camel, snake, kebab and other cases.',
  description: 'Convert text case online: UPPER, lower, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE, slug and more. Private, in your browser.',
  keywords: ['case converter', 'title case converter', 'camelcase converter', 'snake case', 'uppercase to lowercase'],
  sections: [
    { h: `Fifteen ways to change text`, p: [
      `Type or paste text and choose a style. The result appears straight away and can be copied, downloaded or sent back to the input box to chain another change. The styles are UPPER CASE, lower case, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE, dot.case, url-slug, aLtErNaTiNg, iNVERSE, reversed text and a Tidy spaces option that fixes messy spacing and blank lines.`,
      `Your last choice is remembered on this device, so if you convert text in the same style every day it is ready when you open the page.` ] },
    { h: `Writing styles: title and sentence case`, p: [
      `Title Case capitalises the main words in a heading and keeps short words such as a, an, the, and, but, or, for, of and in lower case unless they come first or last. Style guides do not agree on every detail, such as whether to capitalise words of four letters, so check the guide your publisher uses for formal work.`,
      `Sentence case writes everything in lower case except the first letter of each sentence, which is how normal prose reads and how many modern interfaces write headings. It is also the quick fix for text that arrived in all capitals. Proper names, such as a city or a person, will be lower case after the conversion, so review the result.` ] },
    { h: `Naming styles for programmers`, p: [
      `Programming languages and tools favour different conventions. camelCase, with each word after the first capitalised, is common for variables and functions in JavaScript, Java and Swift. PascalCase capitalises every word and is used for classes and components. snake_case is common in Python, Ruby and database column names. kebab-case, with hyphens, is used in CSS class names, file names and web addresses. CONSTANT_CASE is used for constants and environment variables.`,
      `The converter splits input into words in a smart way. It understands spaces, underscores, hyphens and dots, and it also finds the boundaries inside a name such as XMLHttpRequest, giving xml_http_request in snake case. That makes it easy to move a name from one convention to another.` ] },
    { h: `Slugs for web addresses`, p: [
      `The url-slug style makes text safe for a web address or a file name. It removes accents so Crème brûlée becomes creme-brulee, changes everything to lower case, replaces spaces and symbols with single hyphens and trims hyphens from the ends. Short, readable slugs are easier to share and easier for people and search engines to understand.`,
      `Slug conversion handles Latin letters with accents. Text in scripts such as Urdu, Arabic or Chinese has no basic Latin form, so it is removed from the slug. For those, write a short English summary for the address instead.` ] },
    { h: `Tidy spaces and other utilities`, p: [
      `Tidy spaces collapses repeated spaces and tabs into one, removes spaces at the start and end of lines, shortens three or more blank lines into one empty line and trims the whole text. It is helpful for text copied from PDFs and emails, which often has odd spacing.`,
      `Reverse text turns the characters around, keeping emoji intact. Alternating and inverse case are mostly for fun, but inverse case is useful for fixing text that was typed with the caps lock key on by mistake.` ] },
    { h: `Notes and limits`, p: [
      `Letter case rules differ between languages. The tool uses the standard rules of your browser, which work well for most alphabets. Some letters have special behaviour, for example the German sharp s in capitals or the Turkish dotted and dotless i, so review those texts.`,
      `All conversion happens in your browser. Your text is not uploaded or stored.` ] },
  ],
  faq: [
    { q: `What is the difference between camelCase and PascalCase?`, a: `camelCase starts with a lower case letter, like userName. PascalCase starts with a capital, like UserName.` },
    { q: `How do I fix text typed in all capitals?`, a: `Choose Sentence case to make it read like normal prose, or lower case and then adjust names and the first words yourself.` },
    { q: `Which words stay lower case in Title Case?`, a: `Short words such as a, an, the, and, but, or, for, of and in, unless they are the first or last word.` },
    { q: `Does it keep emoji and accents?`, a: `Yes. Emoji and accented letters are kept. The url-slug style removes accents on purpose.` },
    { q: `Is my text sent anywhere?`, a: `No. It is converted in your browser.` },
  ],
};
