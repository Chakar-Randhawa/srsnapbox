export default {
  sections: [
    { h: `Where QR codes work well`, p: [
      `Restaurants use them for menus, shops for product pages and reviews, events for tickets and schedules, and businesses on cards, packaging and posters. They suit any situation where typing a long address is a hassle. Teachers add them to handouts that link to videos, and landlords stick them in properties so guests can find Wi-Fi details and house rules.`,
      `A QR code is best when the destination is mobile-friendly. Linking to a desktop-only page frustrates scanners, so check the page on a phone first.` ] },
    { h: `Safety for people who scan`, p: [
      `People scan codes without seeing where they lead. Be a good citizen by showing the address beside the code or by using a short, recognisable domain. As a scanner, look at the address the phone shows before you open it, and be careful with codes stuck over other codes in public places, which is a known trick for sending people to harmful pages.`,
      `If you publish codes on printed material, put them where they cannot be easily covered, and check them periodically.` ] },
    { h: `Static versus dynamic codes`, p: [
      `The codes made here are static: the destination is part of the pattern. That is why they never expire and cannot be tracked, and also why you cannot change the destination after printing. Dynamic codes, offered by some services, point to a short link that the owner can edit and measure, but they stop working if the service stops or the subscription ends.`,
      `If you want to change a destination later, point the code at an address on a domain you control and update the page behind it.` ] },
    { h: `Print and display checklist`, p: [
      `Check that the code has a clear border and strong contrast. Print it at a size suited to the scanning distance. Avoid wrapping it around a curved surface such as a bottle without testing. Keep glossy reflections away from it, and do not stretch it: the code must stay a perfect square.`,
      `Test with different phones and with the camera app as well as a scanner app. Keep a note of what each code points to so you can update the destination pages when needed.` ] },
  ],
  faq: [
    { q: `Can I track how many people scan the code?`, a: `Not with this tool. Static codes carry no tracking. Add analytics to the destination page if you need counts.` },
    { q: `How much text can a QR code hold?`, a: `Several thousand characters at the lowest correction level, but shorter content scans faster and more reliably.` },
  ],
};
