export default {
  slug: 'timestamp-converter', icon: 'clock', title: 'Unix Timestamp Converter',
  short: 'Convert Unix timestamps to dates and back, in any time zone, with a live clock.',
  description: `Convert Unix timestamps in seconds, milliseconds or microseconds to dates and back, in any time zone, with a live clock, ISO 8601 and relative time. Private, in your browser.`,
  keywords: ['unix timestamp converter', 'epoch converter', 'timestamp to date', 'date to unix timestamp', 'epoch time'],
  sections: [
    { h: `What a Unix timestamp is`, p: [
      `A Unix timestamp counts the seconds since midnight on 1 January 1970 in Coordinated Universal Time. That moment is called the epoch. Because it is just one number with no time zone, it is an easy way for programs and databases to store and compare moments in time. A timestamp means the same instant for everybody on Earth, and only its display changes with the time zone.`,
      `The top of the page shows the current time as a live Unix timestamp in seconds and in milliseconds, with buttons to copy either one or the ISO 8601 form. It updates every second.` ] },
    { h: `Converting a timestamp to a date`, p: [
      `Type a number or a date into the box. The tool decides which unit you meant from the size of the number: up to eleven digits are seconds, up to fourteen are milliseconds, up to seventeen are microseconds and longer values are nanoseconds. It tells you what it assumed. JavaScript, Java and many web APIs use milliseconds, while Unix systems, PHP, Python time functions and most databases use seconds.`,
      `The results show the Unix time in seconds and milliseconds, the ISO 8601 text in UTC, the time in your own time zone and in any zone you pick, the day of the week, the day of the year and a relative description such as in 3 hours or 2 months ago. You can also paste a date text, such as 2024-05-01T10:30:00Z, and get the timestamp.` ] },
    { h: `Time zones and daylight saving`, p: [
      `The zone list has every time zone your browser knows, such as Asia/Karachi, Europe/London and America/New_York, and it starts on the zone of your device. Zones are named by place, not by abbreviations like EST, because an abbreviation can mean different things and does not know when daylight saving starts.`,
      `To go the other way, enter a date and time and the zone it belongs to. The tool works out the exact instant, including daylight saving rules. Times that do not exist, because clocks jumped forward, or that happen twice, because clocks went back, are resolved to a reasonable instant, so check them if you work near a change.` ] },
    { h: `ISO 8601 and why it is useful`, p: [
      `ISO 8601 writes dates in the order year, month, day, then hour, minute and second, such as 2024-05-01T10:30:00Z. The final Z means UTC. Because the largest unit comes first, the text sorts correctly as plain text, and it cannot be confused with day-first or month-first dates. It is the best choice for logs, data files and APIs.`,
      `When you share a time with people in other places, send a timestamp or an ISO date with the zone, not just 3 pm. It saves a surprising number of missed meetings.` ] },
    { h: `Limits and the year 2038`, p: [
      `Older systems store Unix time in a signed 32-bit number, which runs out at 03:14:07 UTC on 19 January 2038. After that moment such a number wraps around to a date in 1901. Modern systems use 64-bit numbers, which last for billions of years, but embedded devices and old databases are worth checking.`,
      `Unix time ignores leap seconds, so each day has exactly 86,400 seconds in it. This is simple and good for most purposes, but it is not enough for work that needs astronomical precision. Dates far outside the years 1970 to 2100 are shown correctly where your browser supports them.` ] },
    { h: `Troubleshooting`, p: [
      `The date is far in the future or the past: you probably have the wrong unit. A value in milliseconds treated as seconds lands in the year 50000 or so. Check the unit note under the box.`,
      `The time is off by some hours: compare the zones. The ISO line is always UTC, and the other lines use the zone shown in their label. Your device clock and time zone setting also affect the live clock.` ] },
  ],
  faq: [
    { q: `Is a Unix timestamp in seconds or milliseconds?`, a: `Both are used. Unix systems and most databases use seconds. JavaScript and many web APIs use milliseconds. The tool detects the unit from the size of the number.` },
    { q: `Which time zone does a timestamp use?`, a: `None. It is a count of seconds since the epoch in UTC. A time zone only matters when you display it as a date.` },
    { q: `What is the 2038 problem?`, a: `Systems that store Unix time as a signed 32-bit number overflow on 19 January 2038. Current 64-bit systems do not have this limit.` },
    { q: `Can I convert a date to a timestamp?`, a: `Yes. Use the date and time box at the bottom, choose the zone the time belongs to and read the seconds.` },
    { q: `Does it handle leap seconds?`, a: `No. Unix time ignores them, as most software does.` },
  ],
};
