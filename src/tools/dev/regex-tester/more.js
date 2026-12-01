export default {
  sections: [
    { h: `A short syntax reference`, p: [
      `A dot matches any character except a line break. A backslash d matches a digit, backslash w a letter, digit or underscore, and backslash s a space. Their capital versions mean the opposite. Square brackets match one of a set, such as a to f, and a caret inside them negates the set. A star means zero or more, a plus means one or more, a question mark means optional and curly braces such as 3,5 set a count.`,
      `The caret and dollar sign anchor to the start and end. A vertical bar means or. Parentheses group and capture. A backslash b matches a word boundary. Lookahead, written with a question mark and an equals sign, checks what follows without using it up.` ] },
    { h: `Patterns for real tasks`, p: [
      `Finding all numbers in a text is a backslash d with a plus. Trimming spaces from the start and end of lines uses a caret with backslash s and a star, or backslash s, a star and a dollar sign, with the replacement left empty and the m flag on. Reordering a date from year-month-day to day-month-year captures the three parts and writes dollar three, dollar two, dollar one in the replacement.`,
      `For validation such as email addresses, remember that a simple pattern catches typing mistakes but cannot prove an address exists. The reliable test is to send a message. Use patterns to help people fix errors, not to reject unusual but valid input.` ] },
    { h: `Writing patterns that stay fast`, p: [
      `Be specific. A pattern that says one or more letters followed by an at sign is faster and clearer than one that says any character, many times. Avoid repeating a group that can match the same text in two ways. Anchor patterns when you can, and use lazy repeats or negated sets such as not-a-quote instead of dot-star between delimiters.`,
      `If the tester stops a pattern, rewrite it before using it on a server, where one slow pattern on hostile input can block a process for a long time.` ] },
  ],
  faq: [
    { q: `What is the difference between greedy and lazy matching?`, a: `Greedy repeats take as much text as possible. Adding a question mark after the repeat makes it lazy, so it takes as little as possible.` },
    { q: `How do I match across several lines?`, a: `Use the s flag so the dot matches line breaks, or use a set such as backslash s with backslash S, which matches any character including line breaks.` },
  ],
};
