export default {
  sections: [
    { h: `Comparing contracts, terms and documents`, p: [
      `When a company sends a new version of a contract or its terms of service, reading everything again is slow, and an important change can hide in a single word. Paste the old text on the left and the new one on the right. The word-level highlights point at changes such as 30 days becoming 14 days or may becoming shall.`,
      `This is a text comparison only. It cannot tell you whether a change is good or bad, so read every marked place carefully, and take advice for anything legally important.` ] },
    { h: `Comparing code and configuration`, p: [
      `For code, paste two versions of a function or file. For configuration files that were reformatted, turn on Ignore spaces. For data, format and sort both sides first with the JSON Formatter. When a long file has only a few edits, the unchanged beginning and end are skipped automatically, so the comparison stays fast.`,
      `Version control tools do the same job inside a project, with history. This page is for the many times you just have two pieces of text in front of you and no repository.` ] },
    { h: `Reading the result well`, p: [
      `Start with the counts to see how big the change is. Scan the side-by-side view for red and green blocks. Inside a changed line, the darker words are the exact edits. Use the unified list when you want to quote the change in a message.`,
      `If a large block seems to have changed but you expected little, look at indentation, line endings and invisible characters such as non-breaking spaces. Switch on Ignore spaces to find out whether the difference is only in the spacing.` ] },
  ],
  faq: [
    { q: `Why does a small edit mark the whole paragraph as changed?`, a: `A line diff compares whole lines. Inside paired lines the changed words are highlighted more darkly, so look for those.` },
    { q: `Can I compare more than two texts?`, a: `Not at once. Compare them in pairs, for example the first with the second, then the second with the third.` },
  ],
};
