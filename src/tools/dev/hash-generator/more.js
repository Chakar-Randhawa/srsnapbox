export default {
  sections: [
    { h: `Hashes in everyday engineering`, p: [
      `Version control systems identify every commit and file by a hash. Package managers publish a checksum next to each release so you can confirm what you downloaded. Content delivery networks and browsers use a hash of a script in the integrity attribute to refuse a file that was altered on the way. Backup tools use hashes to find duplicate data without comparing whole files.`,
      `The same idea powers a short fingerprint of a long document: if two people calculate the same SHA-256 for a file, they hold identical files, and only a few characters need to be compared out loud or in a message.` ] },
    { h: `Why small changes matter`, p: [
      `Try typing hello, then Hello, then hello with a space at the end. The three hashes are completely different, because a hash reacts to every bit of the input. This avalanche effect is what makes it hard to find two inputs that share a hash and what makes hashes useful for spotting tampering.`,
      `It also explains why matching a hash from another system fails so often: invisible differences such as a final line break, Windows line endings or a different text encoding change the result. When the check matters, hash the exact bytes of a file rather than copied text.` ] },
    { h: `Salting and why plain hashes are not for passwords`, p: [
      `Attackers keep huge tables of hashes of common passwords. A salt is a random value added to each password before hashing, so the same password gives a different result for each user and the tables no longer help. Combine a salt with a deliberately slow function, such as Argon2 or bcrypt, and guessing becomes expensive.`,
      `A plain SHA-256 of a password, even with a salt, can still be tried billions of times a second on a graphics card. That is why this tool is for checksums, fingerprints and message authentication, and not for storing passwords.` ] },
  ],
  faq: [
    { q: `Why are the hashes different for the same text in two tools?`, a: `Usually a hidden difference: a trailing newline, line ending style or text encoding. This tool hashes the UTF-8 bytes of exactly what is in the box.` },
    { q: `Can two different files have the same hash?`, a: `In theory yes, but for SHA-256 it is not possible in practice. For MD5 and SHA-1, people have deliberately made colliding files, so do not rely on them for security.` },
  ],
};
