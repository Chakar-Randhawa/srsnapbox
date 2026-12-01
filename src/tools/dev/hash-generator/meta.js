export default {
  slug: 'hash-generator', icon: 'hash', title: 'Hash Generator: MD5, SHA-1, SHA-256 and SHA-512',
  short: 'Hash text or files with MD5 and the SHA family, with HMAC and a checksum comparer.',
  description: 'Generate MD5, SHA-1, SHA-256, SHA-384 and SHA-512 hashes of text or files, add HMAC, and compare with a published checksum. Runs in your browser, files are not uploaded.',
  keywords: ['hash generator', 'sha256 generator', 'md5 hash', 'file checksum', 'hmac generator', 'verify download'],
  sections: [
    { h: `What a hash is`, p: [
      `A hash function turns any amount of data into a short fixed-length fingerprint. The same input always gives the same fingerprint, a tiny change gives a completely different one, and you cannot work backwards from the fingerprint to the original. That makes hashes ideal for checking that data has not changed, for finding duplicate files and as a building block in digital signatures.`,
      `This tool calculates five hashes at once as you type or when you choose a file: MD5, SHA-1, SHA-256, SHA-384 and SHA-512. Copy any of them with one click, and switch between lower case and upper case letters.` ] },
    { h: `Checking a download`, p: [
      `Software publishers often list a checksum next to a download, usually SHA-256. After downloading, choose the file on the File tab and paste the published value into the comparison box. If it matches, the tool says which algorithm matched. If it does not, the file was damaged during download or was changed, and you should not run it.`,
      `Files are read on your device and hashed in your browser. They are not uploaded, so you can safely check installers, disk images and private documents. Very large files depend on your memory, so a multi-gigabyte image is better checked with a command line tool.` ] },
    { h: `Which algorithm to use`, p: [
      `SHA-256 is the sensible default for new work. SHA-384 and SHA-512 are longer members of the same family. MD5 and SHA-1 are older and have known weaknesses: researchers can create two different files with the same MD5 or SHA-1 hash. They are still fine for catching accidental corruption, but they must not be used for signatures, certificates or anything where someone might attack the data on purpose.`,
      `Never use a plain hash to store passwords. Fast hashes can be guessed billions of times a second. Password storage needs a slow, salted method such as bcrypt, scrypt or Argon2, which is a different tool from this one.` ] },
    { h: `HMAC for proving who made a message`, p: [
      `Turn on HMAC and enter a secret key to calculate a keyed hash. An HMAC proves two things at once: the message was not changed, and it was made by someone who knows the key. It is used to sign webhooks, API requests and tokens. The receiver recalculates the HMAC with the same secret and compares.`,
      `HMAC is offered with the SHA algorithms. It is not offered for MD5, which should not be used for new designs. Keep keys secret and long. A key typed into this page stays in your browser.` ] },
    { h: `Text, encodings and surprises`, p: [
      `For text, the hash is calculated on its UTF-8 bytes. A hash of the word hello is the same here as in most programming languages, but a hidden difference such as a trailing newline, a different line ending style or an extra space produces a completely different result. If you cannot match a value from another system, check these first.`,
      `The empty text has a well-known hash for each algorithm, which is a quick way to confirm a program is working. The MD5 of nothing, for example, is d41d8cd98f00b204e9800998ecf8427e.` ] },
    { h: `Troubleshooting`, p: [
      `The hash does not match the published one: confirm you used the same algorithm, copied the full value without spaces and downloaded the exact same file. Some sites publish checksums for a compressed archive and not for the file inside it.`,
      `The file will not hash: it may be too large for your browser memory or unreadable. Close other tabs and try again, or use a command line checksum tool.` ] },
  ],
  faq: [
    { q: `Can a hash be reversed to get the original data?`, a: `No. Hash functions are one-way. Attackers can only guess inputs and compare, which is why weak or short inputs are risky.` },
    { q: `Is MD5 still safe to use?`, a: `Only for non-security checks such as spotting accidental corruption. It is broken for signatures and anything an attacker could target.` },
    { q: `Which hash should I use for passwords?`, a: `None of these. Use a slow password hashing method such as Argon2, scrypt or bcrypt with a unique salt.` },
    { q: `Are my files uploaded to be hashed?`, a: `No. The hash is calculated in your browser from the file on your device.` },
    { q: `What is the difference between a hash and HMAC?`, a: `A hash needs no key and anyone can compute it. HMAC mixes in a secret key, so only people who know the key can produce or check the value.` },
  ],
};
