export default {
  sections: [
    { h: `Passphrases and passwords you must remember`, p: [
      `A password manager can hold long random passwords, but you still need a few you remember: the master password, your device login and your email. For those, a passphrase of four to six random, unrelated words is much easier to type and remember than a short string of symbols, and it can be very strong when the words are chosen by a random process and not by you.`,
      `Do not pick the words yourself or use a line from a song or a quote. Choose them with dice or a generator, and add an extra word if the account is important. Never use the same passphrase for two accounts.` ] },
    { h: `What to do after a breach`, p: [
      `If a service you use announces a breach, change that password at once, and change it everywhere you used the same or a similar one. Check whether your email address appears in public breach lists through a trusted service, and treat the account as compromised if it does.`,
      `Look at the account recovery options too: the recovery email, the phone number and the security questions. Attackers who cannot guess a password often succeed through weak recovery. Use made-up answers for security questions and store them in your password manager.` ] },
    { h: `Why site rules sometimes get in the way`, p: [
      `Some sites limit length to 16 or 20 characters, forbid certain symbols or require a symbol and a number even though that does not make a password stronger. Use the longest length they accept and switch off the types they reject. If a site truncates passwords silently, a very long password may fail to match later, so generate a length they definitely accept.`,
      `Avoid typing passwords on shared computers. If you must, change the password afterwards and sign out completely.` ] },
  ],
  faq: [
    { q: `Should I change my passwords regularly?`, a: `Not on a fixed schedule. Change one when you suspect it was exposed. Frequent forced changes lead people to choose weaker, predictable passwords.` },
    { q: `Is it better to use a password manager?`, a: `Yes for most people. It lets you use a different long random password for every account without memorising them.` },
  ],
};
