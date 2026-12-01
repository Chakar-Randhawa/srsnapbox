export default {
  slug: 'word-counter', icon: 'counter', title: 'Word and Character Counter',
  short: 'Count words, characters, sentences and reading time, and check platform limits.',
  description: 'Count words, characters, sentences and paragraphs, estimate reading and speaking time, see keyword frequency and check limits for X, SMS and meta descriptions. Private, in your browser.',
  keywords: ['word counter', 'character counter', 'reading time calculator', 'count words online', 'keyword density'],
  sections: [
    { h: `Counts that update as you type`, p: [
      `Paste or type text and see words, characters with and without spaces, sentences, paragraphs, reading time, speaking time, the average word length and the longest word. The numbers change with every keystroke, so you can trim an essay to a limit without pressing anything. You can also open a plain text file, and copy the counts as a short summary.`,
      `Counting follows the way people read text. A word is a run of letters or digits, with an apostrophe or hyphen inside it counted as part of the same word, so don't and well-known are one word each. Text in any language is supported, including accented letters, Urdu, Arabic and other scripts.` ] },
    { h: `Reading and speaking time`, p: [
      `Reading time assumes 225 words a minute, a reasonable average for adults reading ordinary text. Careful readers and readers of technical material are slower, and skimmers are faster, so treat the number as a guide. Speaking time assumes 130 words a minute, which suits a clear, unhurried talk. Presentations with pauses and slides usually take longer.`,
      `If you write for a talk, divide your target time by the speaking rate to find a word count. A five-minute speech is roughly 650 words. For articles, showing a reading time near the top is a courtesy that readers like.` ] },
    { h: `Platform limits`, p: [
      `Several limits sit under the text box with a progress bar that turns red when you go over. An X (Twitter) post is limited to 280 characters for most accounts. A single text message holds 160 characters of basic text, and fewer if it contains characters outside the basic set, which switches it to a shorter encoding. Search results show roughly the first 60 characters of a page title and about 160 of a meta description, though the exact cut depends on the pixel width.`,
      `Instagram captions can be up to 2,200 characters and LinkedIn posts up to 3,000. Limits change from time to time, so check the platform if a precise figure matters. The characters counted include spaces and line breaks.` ] },
    { h: `Most used words`, p: [
      `The table lists the ten words you use most, with how many times each appears and its share of the text. Very common words such as the, and and of are left out, as are numbers and words shorter than three letters, so the list shows your actual topics.`,
      `Writers use it to spot overused words and to check that a topic word appears naturally. Be careful with search engine optimization. Writing for people matters most, and forcing a keyword to reach a certain percentage makes text worse. A word that makes up a very large share of an article usually signals repetition.` ] },
    { h: `Characters, bytes and emoji`, p: [
      `Characters are counted as the symbols a person sees, so an emoji counts as one even though it takes several bytes inside the computer. Some platforms count differently. X, for example, gives extra weight to certain scripts and counts every web address as a fixed length. If the platform shows a different number from this tool, trust the platform for that platform.`,
      `The count without spaces is what some assignments, translators and publishers use. Pricing for translation is often based on words or on characters without spaces, so it is worth knowing both.` ] },
    { h: `Privacy and troubleshooting`, p: [
      `Your text stays in your browser. It is not sent anywhere and is not saved after you close the page, so you can count drafts of private documents safely.`,
      `A different word count from another program is normal. Programs disagree on how to treat hyphens, numbers, URLs and symbols. If you must meet an exact requirement, check which program the reader will use.` ] },
  ],
  faq: [
    { q: `How are words counted?`, a: `A word is a run of letters or digits. An apostrophe or hyphen inside a word keeps it as one word, so don't counts once.` },
    { q: `Why is my count different in Word or Google Docs?`, a: `Programs treat hyphens, numbers, links and symbols differently. Small differences are normal.` },
    { q: `How is reading time calculated?`, a: `Words divided by 225 words a minute. Speaking time uses 130 words a minute.` },
    { q: `Does it work for other languages?`, a: `Yes for languages that separate words with spaces, including Urdu and Arabic. Languages written without spaces, such as Chinese, are counted as runs of characters.` },
    { q: `Is my text saved?`, a: `No. It stays in your browser and disappears when you close the page.` },
  ],
};
