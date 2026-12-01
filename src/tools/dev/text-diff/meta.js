export default {
  slug: 'text-diff', icon: 'diff', title: 'Text Diff Checker',
  short: 'Compare two texts line by line and word by word, side by side or in one list.',
  description: 'Compare two texts online and see exactly what was added, removed or changed. Side-by-side and unified views, word-level highlights, ignore spaces and case. Private, in your browser.',
  keywords: ['text diff', 'compare text', 'diff checker', 'compare two files online', 'find differences between texts'],
  sections: [
    { h: `What the checker shows`, p: [
      `Paste the original text on the left and the changed text on the right. The tool lines them up and marks every difference: lines that were removed, lines that were added and lines that changed. Inside a changed line, the individual words that differ are highlighted, so a one-word edit in a long sentence is easy to spot without reading the whole line twice.`,
      `You get counts of added and removed lines and a clear statement when the two texts are identical. Everything is calculated in your browser, so contracts, code and private notes are not uploaded.` ] },
    { h: `Two views`, p: [
      `Side by side keeps the original and the new version in two columns with line numbers for each, which is easiest for reading prose and for reviewing edits. Unified shows one list where removed lines start with a minus and added lines start with a plus, which is the familiar style of code review tools and patches.`,
      `Copy as a unified list copies that marked-up version, ready to paste into an email, a ticket or a chat message when you want to show someone exactly what changed.` ] },
    { h: `Ignoring noise`, p: [
      `Two options reduce meaningless differences. Ignore spaces treats runs of spaces and tabs as equal and ignores spaces at the ends of lines, which helps when text was re-indented or copied from a source with different spacing. Ignore capital letters compares text without regard to case.`,
      `When these options hide a difference, the displayed lines are still your original text. Only the comparison is relaxed. This is useful when comparing settings files that were reformatted, or two copies of a document that were pasted from different programs.` ] },
    { h: `How the comparison works`, p: [
      `The tool finds the shortest set of additions and removals that turns one text into the other, using the Myers algorithm, the same family of method used by version control systems. It first skips the beginning and end that are identical, which makes comparing two long files with a few edits very fast. Lines that are removed and added next to each other are paired so their words can be compared.`,
      `If two texts are almost completely different, an exact comparison would be slow and not very useful. In that case the tool shows the differing block as removed and added, and tells you it did so.` ] },
    { h: `Typical uses`, p: [
      `Writers compare drafts. People who receive a revised contract or terms of service compare it with the earlier version to find silent changes. Developers compare configuration files, query results, logs and snippets. Students compare an essay with an earlier draft. Support teams compare two versions of a message to see what a customer changed.`,
      `For structured data, format both sides first. Running two JSON documents through the JSON Formatter with sorted keys makes the comparison show only real changes in the data.` ] },
    { h: `Limits and troubleshooting`, p: [
      `The tool compares up to about 10,000 lines in total at a time. It compares plain text. It does not read Word or PDF files, so copy the text out of them first. Line endings are treated the same whether they came from Windows or other systems.`,
      `If everything is marked as changed, check line endings and indentation and try Ignore spaces. If a moved paragraph looks like a deletion and an addition, that is expected: a line diff does not track moves.` ] },
  ],
  faq: [
    { q: `Is my text uploaded anywhere?`, a: `No. The comparison runs in your browser.` },
    { q: `Can it compare Word or PDF files?`, a: `Not directly. Copy the text from those files and paste it into the two boxes.` },
    { q: `What do the colours mean?`, a: `Red marks text that is only in the original. Green marks text that is only in the changed version. Darker highlights inside a line show the exact words that differ.` },
    { q: `Does it detect moved text?`, a: `No. A paragraph that moved appears as removed in one place and added in another, as in most diff tools.` },
    { q: `What is a unified diff?`, a: `A single list where removed lines begin with a minus and added lines begin with a plus. It is the standard style used in code review and patches.` },
  ],
};
