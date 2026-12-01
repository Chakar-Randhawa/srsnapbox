export default {
  slug: 'password-generator', icon: 'key', title: 'Password Generator and Strength Checker',
  short: 'Create strong random passwords and see how long a guess would really take.',
  description: 'Generate strong random passwords with the secure random generator of your browser, and check how strong any password is. Nothing is sent or stored.',
  keywords: ['password generator', 'strong password', 'random password', 'password strength checker', 'secure password'],
  sections: [
    { h: `How the passwords are made`, p: [
      `Each password is created in your browser using crypto.getRandomValues, the secure random number generator that browsers provide for cryptography. The tool picks characters without bias: it rejects random values that would make some characters more likely than others, so every allowed character has exactly the same chance. When you tick several kinds of characters, at least one of each is guaranteed and the order is then shuffled.`,
      `Nothing is sent over the internet and nothing is saved. The passwords exist on this page until you close it. Your settings for length and character types are remembered on your device only, so they are ready next time.` ] },
    { h: `Length matters more than complexity`, p: [
      `The strength of a random password comes from how many possibilities an attacker must try. With 94 possible characters, each added character multiplies the possibilities by 94. A password of 12 random characters has about 79 bits of strength. Sixteen characters give about 105 bits, and twenty give about 131 bits. Adding length helps far more than swapping a letter for a symbol.`,
      `For accounts you protect with a password manager, 18 to 24 random characters is a good default because you never have to type them. For a password you must remember and type, a long phrase of several unrelated words is easier and strong when the words are chosen at random.` ] },
    { h: `Reading the strength estimate`, p: [
      `For generated passwords the tool shows the strength in bits, calculated as the length multiplied by the logarithm of the number of possible characters. In the checker below, the estimate is lowered for known weaknesses: very common passwords, easy sequences such as 123 or abc, repeated characters, digits only and short length.`,
      `Two crack times are shown. The first assumes an attacker who has stolen a database and can try ten billion guesses a second, which fits fast hashing on powerful hardware. The second assumes guessing through a login page at a thousand guesses a second. Real systems vary a lot, so treat the figures as a comparison, not a promise. A site that stores passwords with a slow method such as bcrypt or Argon2 is much harder to attack than the first figure suggests.` ] },
    { h: `Good habits that matter more than the password`, p: [
      `Use a different password for every account. When one site is breached, reused passwords let attackers open your other accounts. A password manager makes this practical. Turn on two-factor authentication where it is offered, preferably with an authenticator app or a security key instead of text messages.`,
      `Do not build passwords from personal details such as names, birthdays or phone numbers, and do not rely on small tricks like replacing a with @. Attackers know them. Change a password when you learn a site was breached, not on a fixed schedule.` ] },
    { h: `Options explained`, p: [
      `Lowercase, uppercase, numbers and symbols set the pool of characters. If a website refuses some symbols, turn symbols off and use a longer password instead. Avoid look-alike characters removes I, l, 1, O, 0 and o, which helps when a password must be read aloud or typed from paper.`,
      `The list of five extra passwords gives you choices without changing the settings. Press New for a fresh set. Copy puts the password on your clipboard. Clear your clipboard history if your system keeps one.` ] },
    { h: `Troubleshooting`, p: [
      `A site rejects a generated password: it may limit length or symbols. Try a shorter length or switch symbols off. A password feels hard to type: reduce symbols or use the look-alike option.`,
      `The checker shows weak for a password you think is fine: it may be a common password, contain a sequence or be short. Add random characters instead of predictable ones.` ] },
  ],
  faq: [
    { q: `Is it safe to generate passwords in a web page?`, a: `Yes, because the password is created on your device and is never sent anywhere. It uses the browser secure random generator, the same source used for cryptography.` },
    { q: `How long should a password be?`, a: `For random passwords, 16 characters or more is a strong default. Use more for important accounts, and use a password manager so you do not need to remember them.` },
    { q: `Do symbols make a password stronger?`, a: `A little, but length helps far more. If a site restricts symbols, use more letters and digits instead.` },
    { q: `Is the password checker sending my password?`, a: `No. The check runs in your page. Even so, never type a password you use into a tool you do not trust.` },
    { q: `Why do the crack times differ so much?`, a: `Because online login pages limit guesses, while a stolen database can be attacked at full speed. The tool shows both so you can see the range.` },
  ],
};
