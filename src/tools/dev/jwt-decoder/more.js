export default {
  sections: [
    { h: `Debugging authentication problems`, p: [
      `When a login fails, decode the token and check four things. Is it expired, or not valid yet because of a clock difference between servers? Is the audience the service you are calling? Is the issuer the one you expect? Are the roles or scopes that the API needs actually present? Most token bugs are one of these.`,
      `A clock that is a few minutes wrong on a server can reject tokens that are perfectly good. Many libraries allow a small leeway for this. If tokens fail only for some users, compare their device or server clocks first.` ] },
    { h: `Access tokens, ID tokens and refresh tokens`, p: [
      `Systems based on OAuth and OpenID Connect issue several kinds of token. An ID token tells the application who signed in. An access token lets the application call an API, and it is meant for the API, not for reading by the application. Refresh tokens are long-lived credentials used to get new access tokens, and they are often not JWTs at all.`,
      `Short expiry on access tokens limits the damage of a leak. Store tokens carefully, never place them in web addresses and never log them in full.` ] },
    { h: `Common security mistakes`, p: [
      `Accepting the algorithm named in the token header without checking it against an allowed list lets attackers pick weak or no signing. Using a short or guessable secret for HS256 lets them be brute-forced offline. Forgetting to check expiry or audience turns a valid token for one service into a key to another.`,
      `Putting sensitive personal data in the payload exposes it to anyone who can see the token, including browser extensions and logs. Keep payloads small and put only what the receiving service needs.` ] },
  ],
  faq: [
    { q: `What is the difference between HS256 and RS256?`, a: `HS256 uses one shared secret to sign and verify. RS256 uses a private key to sign and a public key to verify, so many services can check tokens without being able to create them.` },
    { q: `Can I change the payload and keep the token valid?`, a: `No. Any change to the header or payload makes the signature fail, unless you can sign it with the secret or private key.` },
  ],
};
