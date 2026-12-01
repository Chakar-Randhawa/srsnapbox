export default {
  slug: 'strong-password-length-and-entropy', title: 'How strong should a password be? Length and entropy explained', readMinutes: 6,
  description: 'What password strength really means, with simple maths: why length beats complexity, how long guesses take and what to do in practice.',
  date: '2026-11-22', tools: ['password-generator', 'hash-generator', 'base64-tool', 'word-counter'],
  sections: [
    { h: `Strength is about guessing`, p: [
      `A password is strong when an attacker would need an impractical number of guesses to find it. If a password is chosen at random from a set of possibilities, the number of guesses depends only on the size of that set. This is the idea behind entropy, a measure of strength in bits. Each added bit doubles the number of possibilities.`,
      `The important word is random. People are very bad at choosing randomly. A password that feels clever, such as a favourite name with a number at the end, falls into the first few thousand guesses that attackers try. The maths below applies to passwords made by a generator, not to passwords made by a person.` ] },
    { h: `The simple formula`, p: [
      `For a random password, the strength in bits is its length multiplied by the number of bits each character provides. A character picked from 26 lowercase letters provides about 4.7 bits. From 62 letters and digits it provides about 5.95 bits. From the 94 printable characters on a normal keyboard it provides about 6.55 bits.`,
      `So twelve random lowercase letters give about 56 bits. Twelve random characters from all 94 give about 79 bits. Sixteen give about 105 bits and twenty give about 131 bits. Notice that going from twelve to sixteen characters adds 26 bits, far more than the extra 22 bits you gain by switching from lowercase only to all characters at twelve.` ] },
    { h: `What the bits mean in time`, p: [
      `Imagine an attacker who has stolen a database of poorly protected passwords and can try ten billion guesses a second. On average they find a password after trying half of the possibilities. A 40-bit password lasts about a minute. A 56-bit password lasts roughly six weeks. A 79-bit password lasts around a million years, and a 105-bit password lasts so long that the number loses meaning.`,
      `These figures are an illustration. A site that stores passwords properly, with a slow method such as Argon2 or bcrypt, slows guessing a great deal. Guessing through a normal login page is limited to far fewer attempts. But you cannot know how a site stores your password, so assume the worst and choose length.` ] },
    { h: `Passphrases for the ones you must remember`, p: [
      `A list of 7,776 words, such as the one used for dice-based passphrases, gives about 12.9 bits for each word chosen at random. Five words give about 65 bits, and six words give about 78 bits. A passphrase of six random words is strong, easy to type and much easier to remember than 14 random symbols.`,
      `The words must be picked by dice or a program, not by you, and they must not be a quote or a line from a song. Use this for your password manager master password, your device login and your email, which are the few secrets you need in your head.` ] },
    { h: `Why rules about symbols disappoint`, p: [
      `Requirements such as one capital, one number and one symbol push people into predictable patterns: a capital first letter, a number or an exclamation mark at the end. Attackers know these habits and try them first. Modern guidance, such as NIST special publication 800-63B, favours length, allowing long passwords and checking new passwords against lists of known breached ones, over composition rules and forced changes.`,
      `If a site forces strange rules, use a generator and a manager and let it satisfy them for you.` ] },
    { h: `What to do today`, p: [
      `Use a password manager and let it create a different random password of 16 or more characters for every account. Choose one strong passphrase for the manager. Turn on two-factor authentication, preferably with an authenticator app or a security key. Check whether your email addresses appear in known breaches and change the passwords that do.`,
      `The Password Generator on this site creates passwords on your device with the secure random generator of your browser, and its checker explains why a password you already use might be weak.` ] },
  ],
  faq: [
    { q: `How many characters should a password have?`, a: `At least 16 for random passwords made by a generator. Use more for important accounts, and let a password manager remember them.` },
    { q: `Is a long passphrase safer than a short complex password?`, a: `Often yes, if the words are chosen at random. Six random words are about as strong as 12 random characters and far easier to remember.` },
  ],
};
