export default {
  slug: 'jwt-decoder', icon: 'token', title: 'JWT Decoder and Verifier',
  short: 'Read the header, payload and expiry of a JSON Web Token and check HMAC signatures.',
  description: 'Decode JSON Web Tokens online. See the header and payload, readable expiry dates, token status and verify HS256, HS384 and HS512 signatures. Runs in your browser.',
  keywords: ['jwt decoder', 'jwt debugger', 'decode jwt token', 'verify jwt', 'jwt expiry checker'],
  sections: [
    { h: `What is inside a JWT`, p: [
      `A JSON Web Token is three pieces of text separated by dots. The first piece is the header, which says how the token is signed, for example HS256 or RS256. The second is the payload, which holds claims: facts about the user or session such as an identifier, a name, roles and times. The third is the signature, which lets a server check that the first two pieces were not changed.`,
      `The header and payload are not encrypted. They are JSON written in URL-safe Base64, so anyone holding the token can read them. This tool decodes them and shows both as formatted JSON, ready to copy.` ] },
    { h: `Time claims and status`, p: [
      `Three standard claims carry times as Unix timestamps in seconds: iat is when the token was issued, nbf is the earliest time it is valid and exp is when it expires. The tool converts them to readable dates in UTC and shows a status: Expired, Not expired, Not valid yet or No expiry claim.`,
      `Expiry problems are one of the most common causes of authentication errors. Pasting a token here quickly shows whether a failure is caused by a token that ran out, by a clock difference between servers, or by something else. Note that the status uses the clock of your device.` ] },
    { h: `Decoding is not verifying`, p: [
      `Reading a token does not prove it is genuine. Anyone can create a token with any content. Trust comes only from checking the signature with the right key. For tokens signed with a shared secret (HS256, HS384 and HS512), enter the secret and the tool recalculates the signature in your browser and tells you whether it matches.`,
      `Tokens signed with a key pair (RS256, ES256 and similar) need the issuer public key, which this tool does not take. It will still decode them and will say plainly that the signature was not checked. Never accept a token in an application just because its contents look right.` ] },
    { h: `Claims you will see`, p: [
      `The registered claims are iss for the issuer, sub for the subject (usually the user), aud for the audience the token is meant for, exp, nbf, iat and jti, a unique token identifier. Applications add their own, such as email, roles or tenant. Because the payload is readable, never put passwords or private data in it.`,
      `If the header says the algorithm is none, the token is unsigned. Servers must reject such tokens unless they deliberately allow them, because attackers have used this to forge tokens in poorly written systems.` ] },
    { h: `Safe use`, p: [
      `A token that is still valid works like a password for as long as it lives. This tool processes tokens in your browser and does not send them anywhere, and the secret you type for verification stays on your device. Even so, avoid pasting live production tokens into any tool when a test token will do, and rotate any token you shared by accident.`,
      `Use the Sample button to see how a decoded token looks. The sample is the well-known example token from the JWT documentation, signed with the secret your-256-bit-secret.` ] },
    { h: `Troubleshooting`, p: [
      `A message that the token needs three parts means a piece is missing or an extra word was copied. The tool removes a leading Bearer word for you. If decoding fails, check for line breaks or quotation marks around the token.`,
      `A signature shows as not matching: confirm the secret is exactly the one the issuer used, including case and spaces, and that the algorithm in the header is the one you expect.` ] },
  ],
  faq: [
    { q: `Is a JWT encrypted?`, a: `Usually not. The header and payload are only encoded, so anyone with the token can read them. Do not put secrets in them.` },
    { q: `Does decoding prove a token is valid?`, a: `No. Only verifying the signature with the correct key proves a token was issued by the expected party and not changed.` },
    { q: `Can it verify RS256 tokens?`, a: `Not in this version. It decodes them, but checking needs the issuer public key. HS256, HS384 and HS512 can be verified with a secret.` },
    { q: `Why does my token show as expired?`, a: `Its exp time is in the past according to your device clock. A wrong clock on your device or on a server can also cause this.` },
    { q: `Is my token sent to your servers?`, a: `No. Decoding and verification run in your browser.` },
  ],
};
