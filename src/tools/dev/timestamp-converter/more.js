export default {
  sections: [
    { h: `Timestamps in code`, p: [
      `In JavaScript, Date.now() returns milliseconds, and new Date(ms) builds a date. In Python, time.time() gives seconds as a number with decimals. In PHP, time() returns seconds. In SQL databases, functions such as UNIX_TIMESTAMP or EXTRACT(EPOCH FROM ...) convert between dates and seconds. On a Linux or macOS terminal, the date command can print the current Unix time.`,
      `Mixing seconds and milliseconds is the most common timestamp bug. If a date lands in January 1970, a value in seconds was treated as milliseconds. If it lands thousands of years away, the opposite happened. Paste the value here and the unit note tells you at once.` ] },
    { h: `Storing and sending times safely`, p: [
      `Store moments in time as UTC, either as a Unix timestamp or as an ISO 8601 text with a Z, and convert to a local zone only when showing it to a person. Store the time zone separately when the local time matters, for example for a meeting that must stay at 9 am local time even when daylight saving changes.`,
      `Never store a local time without its zone. It cannot be converted back reliably, because the same clock reading occurs at different instants in different places.` ] },
    { h: `Planning across time zones`, p: [
      `To find a meeting time for people in different places, pick the zone of each person in the list and enter one timestamp. The results show the local time in your chosen zone, and you can switch the zone to see another. Daylight saving changes on different dates in different countries, so check meetings near the change dates in March, April, October and November.`,
      `Some countries use half-hour or 45-minute offsets, and many have no daylight saving at all. Always use the named zones from the list rather than guessing offsets.` ] },
  ],
  faq: [
    { q: `Why does my date show 1970?`, a: `A timestamp in seconds was probably read as milliseconds, or the value is zero. The epoch is 1 January 1970 UTC.` },
    { q: `Should I store local time or UTC?`, a: `Store UTC for moments in time and convert for display. Store the zone separately when the local clock time matters.` },
  ],
};
