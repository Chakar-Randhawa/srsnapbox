export default {
  slug: 'regex-tester', icon: 'regex', title: 'Regex Tester with Live Matches',
  short: 'Test regular expressions with highlighted matches, groups, replace and a safety timeout.',
  description: 'Test JavaScript regular expressions online with live highlighting, capture groups, named groups, flags and replace. Stops runaway patterns automatically. Private, in your browser.',
  keywords: ['regex tester', 'regular expression tester', 'regex online', 'javascript regex', 'regex replace'],
  sections: [
    { h: `How to use the tester`, p: [
      `Type a pattern in the top box, choose flags, and paste the text you want to search. Every match is highlighted in the text as you type, and a table lists the position, the matched text and the capture groups of each match. Add a replacement string and you also see the text after replacing, which is how most people check a search and replace before using it in an editor or a program.`,
      `The Examples list fills in common patterns for email addresses, web addresses, phone numbers, dates, IPv4 addresses and hex colours. They are starting points that show the syntax, not perfect validators, so test them with your own data.` ] },
    { h: `Flags explained`, p: [
      `The g flag finds all matches instead of only the first. The i flag ignores upper and lower case. The m flag makes the start and end anchors match at each line, not just at the ends of the whole text. The s flag lets the dot match line breaks. The u flag turns on full Unicode support, which matters for emoji and scripts outside the basic range. The y flag, sticky, only matches at the exact position where the search starts.`,
      `If a pattern finds only one match, you probably forgot the g flag. If it finds nothing on a line you expected, check whether you need m for anchors or s for a dot that must cross lines.` ] },
    { h: `Groups and replacements`, p: [
      `Parentheses create capture groups, numbered from one. Use them to pull out parts of a match, such as the year in a date, and to reuse parts in a replacement: dollar-one and dollar-two insert the first and second groups, and dollar-ampersand inserts the whole match. Named groups, written as a question mark and a name in angle brackets after the opening parenthesis, give a group a readable name that you can use as dollar-less-than-name-greater-than in a replacement.`,
      `Non-capturing groups, written with a question mark and a colon, group things without numbering them. Lookahead and lookbehind assertions check what comes next or before without including it in the match, and they are supported in current browsers.` ] },
    { h: `Greedy, lazy and why patterns go wrong`, p: [
      `By default, repeats such as star and plus are greedy and take as much as they can. In text with several quoted parts, a pattern like a quote, dot-star, a quote matches from the first quote to the last. Adding a question mark after the repeat makes it lazy, so it stops at the first closing quote. Another very common mistake is forgetting that a dot means any character: to match a real full stop, write a backslash before it.`,
      `Anchors and word boundaries make patterns stricter. A caret and a dollar sign match the start and end, and a backslash b matches the edge of a word. Without them, a pattern for the digits 123 also matches inside 41235.` ] },
    { h: `Protection from runaway patterns`, p: [
      `Some patterns can take an enormous time on certain text. Nested repeats such as an a-plus inside another plus, followed by a character that fails, make the engine try an exponential number of ways. This is called catastrophic backtracking, and in a normal page it would freeze the browser tab.`,
      `The tester runs your pattern in a separate worker and stops it after a short time limit. If that happens, you see an explanation instead of a frozen page. The same problem can cause real outages when such a pattern runs on a server, so a pattern that is stopped here deserves to be rewritten with fewer nested repeats.` ] },
    { h: `Limits and differences between languages`, p: [
      `This tool uses the JavaScript regular expression engine of your browser. Languages such as Python, PHP, Java and .NET have similar syntax but differ in details, for example in lookbehind support, named group syntax, possessive quantifiers and flags. A pattern that works here is a very good draft for another language, but test it there too.`,
      `Up to 1,000 matches are collected and 200 are shown in the table, to keep the page fast. Very long test texts are fine, but highlighting thousands of matches can be slow on a phone.` ] },
  ],
  faq: [
    { q: `Which regex flavour does this use?`, a: `JavaScript, as implemented by your browser. It is close to other languages, but check details such as lookbehind and named groups in your own language.` },
    { q: `Why was my pattern stopped?`, a: `It ran longer than the time limit, which usually means catastrophic backtracking. Reduce nested repeats or make the pattern more specific.` },
    { q: `Why do I only get one match?`, a: `Turn on the g flag. Without it, a regular expression stops after the first match.` },
    { q: `How do I match a literal dot or bracket?`, a: `Put a backslash in front of it. The dot, brackets, parentheses, plus, star, question mark and a few other characters have special meaning otherwise.` },
    { q: `Is my text uploaded?`, a: `No. Matching runs in your browser, in a worker that is created on your device.` },
  ],
};
