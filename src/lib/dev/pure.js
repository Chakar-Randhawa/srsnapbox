// Core logic for the developer and text tools. No DOM access, so every function is tested in Node.

// ---------- JSON ----------
export function positionToLineCol(text, pos) {
  let line = 1, col = 1;
  for (let i = 0; i < pos && i < text.length; i++) { if (text[i] === '\n') { line++; col = 1; } else col++; }
  return { line, col };
}

/** Strict JSON scanner used only to explain WHERE invalid JSON goes wrong, the same way in every browser. */
function findJsonError(text) {
  const n = text.length;
  let i = 0;
  const show = (c) => (c === undefined ? 'end of input' : c === '\n' ? 'a line break' : `'${c}'`);
  const fail = (message, pos = i) => { throw { message, pos }; };
  const ws = () => { while (i < n && ' \t\n\r'.includes(text[i])) i++; };
  const str = () => {
    i++;
    while (i < n) {
      const c = text[i];
      if (c === '"') { i++; return; }
      if (c === '\\') {
        const e = text[i + 1];
        if (e === 'u') { if (!/^[0-9a-fA-F]{4}$/.test(text.slice(i + 2, i + 6))) fail('Invalid \\u escape, expected four hex digits', i); i += 6; continue; }
        if (!e || !'"\\/bfnrt'.includes(e)) fail(`Invalid escape sequence \\${e ?? ''}`, i);
        i += 2; continue;
      }
      if (c < ' ') fail('Unescaped line break or control character inside a string', i);
      i++;
    }
    fail('Unterminated string, the closing quote is missing', n);
  };
  const num = () => {
    const re = /-?(0|[1-9]\d*)(\.\d+)?([eE][+-]?\d+)?/y; re.lastIndex = i;
    const m = re.exec(text);
    if (!m) fail(`Invalid number at ${show(text[i + 1])}`, i);
    i += m[0].length;
  };
  const value = () => {
    ws();
    if (i >= n) fail('Unexpected end of input, expected a value', n);
    const c = text[i];
    if (c === '{') {
      i++; ws();
      if (text[i] === '}') { i++; return; }
      for (;;) {
        ws();
        if (text[i] !== '"') fail(`Expected a property name in double quotes but found ${show(text[i])}`);
        str(); ws();
        if (text[i] !== ':') fail(`Expected ':' after the property name but found ${show(text[i])}`);
        i++; value(); ws();
        if (text[i] === ',') { i++; ws(); if (text[i] === '}') fail('Trailing comma: remove the comma before }'); continue; }
        if (text[i] === '}') { i++; return; }
        fail(`Expected ',' or '}' but found ${show(text[i])}`);
      }
    }
    if (c === '[') {
      i++; ws();
      if (text[i] === ']') { i++; return; }
      for (;;) {
        value(); ws();
        if (text[i] === ',') { i++; ws(); if (text[i] === ']') fail('Trailing comma: remove the comma before ]'); continue; }
        if (text[i] === ']') { i++; return; }
        fail(`Expected ',' or ']' but found ${show(text[i])}`);
      }
    }
    if (c === '"') return str();
    if (c === '-' || (c >= '0' && c <= '9')) return num();
    for (const lit of ['true', 'false', 'null']) if (text.startsWith(lit, i)) { i += lit.length; return; }
    fail(`Unexpected character ${show(c)}, expected a value`);
  };
  try { value(); ws(); if (i < n) fail('Unexpected extra text after the end of the JSON'); return null; }
  catch (e) { return e && typeof e.pos === 'number' ? e : null; }
}

const showChar = (c) => (c === undefined ? 'the end of the input' : c === '\n' ? 'a line break' : `"${c}"`);

/** A strict JSON scanner. It finds the exact position and a plain-language reason for the first mistake, which JSON.parse does not always give. */
export function scanJson(text) {
  const n = text.length;
  let i = 0;
  const fail = (message, pos = i) => { const e = new Error(message); e.pos = pos; throw e; };
  const ws = () => { while (i < n && (text[i] === ' ' || text[i] === '\n' || text[i] === '\r' || text[i] === '\t')) i++; };
  const str = () => {
    const start = i; i++;
    while (i < n) {
      const c = text[i];
      if (c === '"') { i++; return; }
      if (c === '\\') {
        const nx = text[i + 1];
        if (nx !== undefined && '"\\/bfnrt'.includes(nx)) { i += 2; continue; }
        if (nx === 'u' && /^[0-9a-fA-F]{4}$/.test(text.slice(i + 2, i + 6))) { i += 6; continue; }
        fail('Invalid escape sequence in a string', i);
      }
      if (c < ' ') fail(c === '\n' ? 'A string cannot contain a raw line break. Write \\n instead' : 'A string contains an unescaped control character', i);
      i++;
    }
    fail('The string that starts here is never closed', start);
  };
  const num = () => {
    const m = /^-?(0|[1-9]\d*)(\.\d+)?([eE][+-]?\d+)?/.exec(text.slice(i));
    if (!m) fail('This is not a valid number');
    i += m[0].length;
    if (/[\w.]/.test(text[i] || '')) fail(`Unexpected ${showChar(text[i])} after a number`);
  };
  const obj = () => {
    i++; ws();
    if (text[i] === '}') { i++; return; }
    for (;;) {
      ws();
      if (text[i] !== '"') fail(text[i] === '}' ? 'Unexpected "}" after a comma. JSON does not allow trailing commas' : `Expected a property name in double quotes, found ${showChar(text[i])}`);
      str(); ws();
      if (text[i] !== ':') fail(`Expected ":" after the property name, found ${showChar(text[i])}`);
      i++; value(); ws();
      if (text[i] === ',') { i++; continue; }
      if (text[i] === '}') { i++; return; }
      fail(`Expected "," or "}" after the value, found ${showChar(text[i])}`);
    }
  };
  const arr = () => {
    i++; ws();
    if (text[i] === ']') { i++; return; }
    for (;;) {
      ws();
      if (text[i] === ']') fail('Unexpected "]" after a comma. JSON does not allow trailing commas');
      value(); ws();
      if (text[i] === ',') { i++; continue; }
      if (text[i] === ']') { i++; return; }
      fail(`Expected "," or "]" after the value, found ${showChar(text[i])}`);
    }
  };
  const value = () => {
    ws();
    if (i >= n) fail('The JSON ends too early. A value was expected');
    const c = text[i];
    if (c === '{') return obj();
    if (c === '[') return arr();
    if (c === '"') return str();
    if (c === '-' || (c >= '0' && c <= '9')) return num();
    for (const lit of ['true', 'false', 'null']) if (text.startsWith(lit, i)) { i += lit.length; return; }
    fail(`Unexpected ${showChar(c)}. A value was expected${/['`]/.test(c) ? ' (JSON strings need double quotes)' : ''}`);
  };
  try { value(); ws(); if (i < n) fail('Unexpected content after the end of the JSON value'); return null; }
  catch (e) { return { pos: e.pos ?? i, message: e.message }; }
}

export function parseJson(text) {
  try { return { ok: true, value: JSON.parse(text) }; }
  catch (e) {
    const found = scanJson(text);
    if (found) return { ok: false, message: found.message, ...positionToLineCol(text, found.pos) };
    return { ok: false, message: e.message.replace(/ in JSON at position \d+.*$/, ''), line: 1, col: 1 };
  }
}

/** Fixes the usual copy-paste mistakes: comments, trailing commas, single quotes and unquoted keys. */
export function repairJson(src) {
  const changes = { comments: 0, trailingCommas: 0, singleQuotes: 0, unquotedKeys: 0 };
  const n = src.length;
  let out = '', i = 0;
  const skip = (j) => {
    while (j < n) {
      if (/\s/.test(src[j])) j++;
      else if (src.startsWith('//', j)) { while (j < n && src[j] !== '\n') j++; }
      else if (src.startsWith('/*', j)) { const e = src.indexOf('*/', j + 2); j = e < 0 ? n : e + 2; }
      else break;
    }
    return j;
  };
  while (i < n) {
    const c = src[i];
    if (c === '"') { let j = i + 1; while (j < n && src[j] !== '"') { if (src[j] === '\\') j++; j++; } out += src.slice(i, j + 1); i = j + 1; continue; }
    if (c === "'") {
      let j = i + 1, s = '';
      while (j < n && src[j] !== "'") {
        if (src[j] === '\\' && src[j + 1] === "'") { s += "'"; j += 2; continue; }
        if (src[j] === '\\') { s += src[j] + (src[j + 1] ?? ''); j += 2; continue; }
        s += src[j] === '"' ? '\\"' : src[j]; j++;
      }
      out += `"${s}"`; i = j + 1; changes.singleQuotes++; continue;
    }
    if (src.startsWith('//', i)) { while (i < n && src[i] !== '\n') i++; changes.comments++; continue; }
    if (src.startsWith('/*', i)) { const e = src.indexOf('*/', i + 2); i = e < 0 ? n : e + 2; changes.comments++; continue; }
    if (c === ',') { const j = skip(i + 1); if (src[j] === '}' || src[j] === ']') { changes.trailingCommas++; i++; continue; } out += c; i++; continue; }
    if (/[A-Za-z_$]/.test(c)) {
      let j = i; while (j < n && /[\w$]/.test(src[j])) j++;
      const word = src.slice(i, j), k = skip(j);
      if (src[k] === ':' && !['true', 'false', 'null'].includes(word)) { out += `"${word}"`; changes.unquotedKeys++; } else out += word;
      i = j; continue;
    }
    out += c; i++;
  }
  return { text: out, changes, total: Object.values(changes).reduce((a, b) => a + b, 0) };
}

export function sortKeysDeep(v) {
  if (Array.isArray(v)) return v.map(sortKeysDeep);
  if (v && typeof v === 'object') return Object.fromEntries(Object.keys(v).sort().map((k) => [k, sortKeysDeep(v[k])]));
  return v;
}

export function jsonStats(v) {
  let keys = 0, arrays = 0, objects = 0, maxDepth = 0;
  const walk = (x, d) => {
    maxDepth = Math.max(maxDepth, d);
    if (Array.isArray(x)) { arrays++; x.forEach((y) => walk(y, d + 1)); }
    else if (x && typeof x === 'object') { objects++; for (const k of Object.keys(x)) { keys++; walk(x[k], d + 1); } }
  };
  walk(v, 0);
  return { keys, arrays, objects, depth: maxDepth };
}

// ---------- Base64 ----------
export const toHex = (u8) => [...u8].map((b) => b.toString(16).padStart(2, '0')).join('');

export function bytesToB64(u8) {
  let s = '';
  for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode(...u8.subarray(i, i + 0x8000));
  return btoa(s);
}
export function b64ToBytes(b64) {
  const clean = b64.replace(/\s/g, '').replace(/-/g, '+').replace(/_/g, '/');
  const padded = clean + '='.repeat((4 - (clean.length % 4)) % 4);
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(padded) || clean.length % 4 === 1) throw new Error('This is not valid Base64.');
  const bin = atob(padded);
  const u8 = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  return u8;
}
export function encodeText(s, { urlSafe = false, pad = true } = {}) {
  let b = bytesToB64(new TextEncoder().encode(s));
  if (urlSafe) b = b.replace(/\+/g, '-').replace(/\//g, '_');
  if (!pad) b = b.replace(/=+$/, '');
  return b;
}
export function decodeText(b64) {
  const body = b64.replace(/^data:[^,]*;base64,/i, '');
  try { return new TextDecoder('utf-8', { fatal: true }).decode(b64ToBytes(body)); }
  catch (e) { if (/valid Base64/.test(e.message)) throw e; throw new Error('The Base64 is valid, but the data is not UTF-8 text. It may be a file. Use the file tab to save it.'); }
}
export function sniffType(u8) {
  const h = (...b) => b.every((x, i) => u8[i] === x);
  if (h(0x89, 0x50, 0x4e, 0x47)) return { mime: 'image/png', ext: 'png' };
  if (h(0xff, 0xd8, 0xff)) return { mime: 'image/jpeg', ext: 'jpg' };
  if (h(0x47, 0x49, 0x46, 0x38)) return { mime: 'image/gif', ext: 'gif' };
  if (h(0x25, 0x50, 0x44, 0x46)) return { mime: 'application/pdf', ext: 'pdf' };
  if (h(0x50, 0x4b, 0x03, 0x04)) return { mime: 'application/zip', ext: 'zip' };
  if (h(0x52, 0x49, 0x46, 0x46) && u8[8] === 0x57 && u8[9] === 0x45) return { mime: 'image/webp', ext: 'webp' };
  return { mime: 'application/octet-stream', ext: 'bin' };
}

// ---------- Passwords ----------
export const SETS = { lower: 'abcdefghijklmnopqrstuvwxyz', upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', digits: '0123456789', symbols: '!@#$%^&*()-_=+[]{};:,.?/' };
const cryptoRandom32 = () => globalThis.crypto.getRandomValues(new Uint32Array(1))[0];
/** Uniform integer in [0, max) without modulo bias. */
export function randomInt(max, rnd = cryptoRandom32) {
  const limit = Math.floor(0x100000000 / max) * max;
  let x; do { x = rnd(); } while (x >= limit);
  return x % max;
}
export function passwordPools(o = {}) {
  const { lower = true, upper = true, digits = true, symbols = true, avoidAmbiguous = false } = o;
  const strip = (s) => (avoidAmbiguous ? s.replace(/[Il1O0o]/g, '') : s);
  return Object.entries({ lower, upper, digits, symbols }).filter(([, on]) => on).map(([k]) => strip(SETS[k]));
}
export function generatePassword(o = {}, rnd) {
  const { length = 16 } = o;
  const pools = passwordPools(o);
  if (!pools.length) throw new Error('Choose at least one kind of character.');
  if (length < pools.length) throw new Error('The length is too short for the chosen character types.');
  const all = pools.join('');
  const chars = pools.map((p) => p[randomInt(p.length, rnd)]);
  while (chars.length < length) chars.push(all[randomInt(all.length, rnd)]);
  for (let i = chars.length - 1; i > 0; i--) { const j = randomInt(i + 1, rnd); [chars[i], chars[j]] = [chars[j], chars[i]]; }
  return chars.join('');
}
const COMMON = new Set(['password', 'password1', '123456', '12345678', '123456789', '1234567890', 'qwerty', 'qwerty123', 'abc123', 'letmein', 'welcome', 'admin', 'iloveyou', 'monkey', 'dragon', 'football', 'baseball', 'sunshine', 'princess', 'login', 'master', 'hello', 'freedom', 'whatever', 'trustno1', 'passw0rd', 'shadow', 'superman', 'michael', 'charlie', 'donald', '111111', '000000', '121212', 'zaq12wsx', '1q2w3e4r', 'qazwsx', 'asdfgh', 'asdfghjkl', 'pakistan', 'allah', 'bismillah', 'ali123', 'changeme']);
export function humanDuration(seconds) {
  if (seconds < 1) return 'instantly';
  const units = [['year', 31557600], ['month', 2629800], ['day', 86400], ['hour', 3600], ['minute', 60], ['second', 1]];
  if (seconds >= 31557600 * 1e6) return 'longer than the age of the universe';
  if (seconds >= 31557600 * 100) return `${(seconds / 31557600).toExponential(1).replace('e+', ' x 10^')} years`;
  for (const [name, s] of units) if (seconds >= s) { const v = Math.floor(seconds / s); return `${v.toLocaleString('en-US')} ${name}${v === 1 ? '' : 's'}`; }
  return 'instantly';
}
export function estimateStrength(pw) {
  if (!pw) return { bits: 0, level: 0, label: 'Empty', issues: [], offline: 'instantly', online: 'instantly' };
  let pool = 0;
  if (/[a-z]/.test(pw)) pool += 26; if (/[A-Z]/.test(pw)) pool += 26; if (/\d/.test(pw)) pool += 10;
  if (/[^\w\s]|_/.test(pw)) pool += 33; if (/[^\x00-\x7f]/.test(pw)) pool += 100; if (/\s/.test(pw)) pool += 1;
  let bits = pw.length * Math.log2(Math.max(pool, 2));
  const issues = [];
  const base = pw.toLowerCase().replace(/[^a-z0-9]+$/g, '').replace(/[@4]/g, 'a').replace(/[30]/g, (m) => (m === '3' ? 'e' : 'o')).replace(/1/g, 'i');
  if (COMMON.has(pw.toLowerCase()) || COMMON.has(base)) { bits = Math.min(bits, 12); issues.push('This is one of the most commonly used passwords.'); }
  const seqs = pw.toLowerCase().match(/(?:012|123|234|345|456|567|678|789|abc|bcd|cde|def|efg|fgh|ghi|hij|qwe|wer|ert|asd|sdf|dfg|zxc)/g);
  if (seqs) { bits -= Math.min(24, seqs.length * 6); issues.push('Contains an easy sequence such as 123 or abc.'); }
  const reps = pw.match(/(.)\1{2,}/g);
  if (reps) { bits -= Math.min(20, reps.length * 5); issues.push('Repeats the same character.'); }
  if (/^\d+$/.test(pw)) { bits = Math.min(bits, pw.length * 3.3); issues.push('Only digits, which are easy to try one by one.'); }
  if (/^(19|20)\d{2}$/.test(pw)) issues.push('Looks like a year.');
  if (pw.length < 8) issues.push('Shorter than 8 characters.');
  if (pw.length < 12 && issues.length === 0) issues.push('Longer passwords are much harder to guess. Aim for 14 or more.');
  bits = Math.max(0, Math.round(bits * 10) / 10);
  const level = bits < 28 ? 0 : bits < 40 ? 1 : bits < 60 ? 2 : bits < 80 ? 3 : 4;
  const guesses = 2 ** Math.max(0, bits - 1);
  return { bits, level, label: ['Very weak', 'Weak', 'Fair', 'Strong', 'Very strong'][level], issues, offline: humanDuration(guesses / 1e10), online: humanDuration(guesses / 1e3) };
}

// ---------- Hashes ----------
/** MD5 (RFC 1321). Not secure for passwords or signatures, but still used for file checksums. */
export function md5(bytes) {
  const K = new Uint32Array(64), S = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21];
  for (let i = 0; i < 64; i++) K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000) >>> 0;
  const len = bytes.length, blocks = ((len + 8) >> 6) + 1, w = new Uint32Array(blocks * 16);
  for (let i = 0; i < len; i++) w[i >> 2] |= bytes[i] << ((i % 4) * 8);
  w[len >> 2] |= 0x80 << ((len % 4) * 8);
  w[blocks * 16 - 2] = (len * 8) >>> 0;
  w[blocks * 16 - 1] = Math.floor(len / 0x20000000) >>> 0;
  let a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;
  for (let off = 0; off < w.length; off += 16) {
    let A = a0, B = b0, C = c0, D = d0;
    for (let i = 0; i < 64; i++) {
      let F, g;
      if (i < 16) { F = (B & C) | (~B & D); g = i; }
      else if (i < 32) { F = (D & B) | (~D & C); g = (5 * i + 1) % 16; }
      else if (i < 48) { F = B ^ C ^ D; g = (3 * i + 5) % 16; }
      else { F = C ^ (B | ~D); g = (7 * i) % 16; }
      F = (F + A + K[i] + w[off + g]) >>> 0;
      A = D; D = C; C = B;
      const s = S[(i >> 4) * 4 + (i % 4)];
      B = (B + ((F << s) | (F >>> (32 - s)))) >>> 0;
    }
    a0 = (a0 + A) >>> 0; b0 = (b0 + B) >>> 0; c0 = (c0 + C) >>> 0; d0 = (d0 + D) >>> 0;
  }
  const out = new Uint8Array(16), dv = new DataView(out.buffer);
  [a0, b0, c0, d0].forEach((v, i) => dv.setUint32(i * 4, v, true));
  return out;
}
export const ALGS = ['MD5', 'SHA-1', 'SHA-256', 'SHA-384', 'SHA-512'];
export async function hashHex(alg, bytes) {
  if (alg === 'MD5') return toHex(md5(bytes));
  return toHex(new Uint8Array(await globalThis.crypto.subtle.digest(alg, bytes)));
}
export async function hmacHex(alg, keyBytes, bytes) {
  const key = await globalThis.crypto.subtle.importKey('raw', keyBytes, { name: 'HMAC', hash: alg }, false, ['sign']);
  return toHex(new Uint8Array(await globalThis.crypto.subtle.sign('HMAC', key, bytes)));
}

// ---------- JWT ----------
function b64uJson(part) { return JSON.parse(new TextDecoder().decode(b64ToBytes(part))); }
export function decodeJwt(token) {
  const parts = token.trim().replace(/^Bearer\s+/i, '').split('.');
  if (parts.length !== 3) throw new Error('A JWT has three parts separated by dots: header.payload.signature.');
  let header, payload;
  try { header = b64uJson(parts[0]); payload = b64uJson(parts[1]); } catch { throw new Error('The header or payload could not be decoded. Check that you pasted the whole token.'); }
  return { header, payload, signature: parts[2], signingInput: `${parts[0]}.${parts[1]}` };
}
export async function verifyHmacJwt(token, secret) {
  const { header, signingInput, signature } = decodeJwt(token);
  const hash = { HS256: 'SHA-256', HS384: 'SHA-384', HS512: 'SHA-512' }[header.alg];
  if (!hash) return { supported: false, alg: header.alg };
  const key = await globalThis.crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash }, false, ['verify']);
  return { supported: true, valid: await globalThis.crypto.subtle.verify('HMAC', key, b64ToBytes(signature), new TextEncoder().encode(signingInput)) };
}
export function jwtTimes(payload, now = Date.now()) {
  const out = [];
  for (const [k, label] of [['iat', 'Issued at'], ['nbf', 'Not valid before'], ['exp', 'Expires']]) {
    if (typeof payload[k] === 'number') out.push({ claim: k, label, iso: new Date(payload[k] * 1000).toISOString(), past: payload[k] * 1000 <= now });
  }
  let status = 'No expiry claim';
  if (typeof payload.exp === 'number') status = payload.exp * 1000 <= now ? 'Expired' : 'Not expired';
  if (typeof payload.nbf === 'number' && payload.nbf * 1000 > now) status = 'Not valid yet';
  return { times: out, status };
}

// ---------- Regex (this function is also sent to a Web Worker as source text, so it must stay self-contained) ----------
export function matchAll(pattern, flags, text, max, replacement) {
  const out = { matches: [], error: null, truncated: false, replaced: null };
  let re;
  try { re = new RegExp(pattern, flags); } catch (e) { out.error = e.message; return out; }
  const global = re.global || re.sticky;
  let m;
  while ((m = re.exec(text)) !== null) {
    out.matches.push({ index: m.index, text: m[0], groups: m.slice(1), named: m.groups ? Object.assign({}, m.groups) : null });
    if (m[0] === '') re.lastIndex++;
    if (!global) break;
    if (out.matches.length >= max) { out.truncated = true; break; }
  }
  if (replacement !== undefined && replacement !== null) { try { out.replaced = text.replace(new RegExp(pattern, flags), replacement); } catch (e) { out.error = e.message; } }
  return out;
}

// ---------- Diff (Myers) ----------
export function diffSeq(a, b, maxD = 2500) {
  let pre = 0;
  while (pre < a.length && pre < b.length && a[pre] === b[pre]) pre++;
  let suf = 0;
  while (suf < a.length - pre && suf < b.length - pre && a[a.length - 1 - suf] === b[b.length - 1 - suf]) suf++;
  const A = a.slice(pre, a.length - suf), B = b.slice(pre, b.length - suf);
  const head = a.slice(0, pre).map((t) => ['eq', t]), tail = a.slice(a.length - suf).map((t) => ['eq', t]);
  const n = A.length, m = B.length;
  if (!n || !m) return { ops: [...head, ...A.map((t) => ['del', t]), ...B.map((t) => ['add', t]), ...tail], approximate: false };
  const max = Math.min(n + m, maxD), off = max + 1, v = new Int32Array(2 * max + 3), trace = [];
  let found = -1;
  for (let d = 0; d <= max && found < 0; d++) {
    trace.push({ base: off - d - 1, arr: v.slice(off - d - 1, off + d + 2) });
    for (let k = -d; k <= d; k += 2) {
      let x = k === -d || (k !== d && v[off + k - 1] < v[off + k + 1]) ? v[off + k + 1] : v[off + k - 1] + 1;
      let y = x - k;
      while (x < n && y < m && A[x] === B[y]) { x++; y++; }
      v[off + k] = x;
      if (x >= n && y >= m) { found = d; break; }
    }
  }
  if (found < 0) return { ops: [...head, ...A.map((t) => ['del', t]), ...B.map((t) => ['add', t]), ...tail], approximate: true };
  const get = (fr, k) => fr.arr[off + k - fr.base];
  let x = n, y = m;
  const mid = [];
  for (let d = found; d >= 0; d--) {
    const fr = trace[d], k = x - y;
    const prevK = k === -d || (k !== d && get(fr, k - 1) < get(fr, k + 1)) ? k + 1 : k - 1;
    const px = d === 0 ? 0 : get(fr, prevK), py = px - prevK;
    while (x > px && y > py) { mid.push(['eq', A[x - 1]]); x--; y--; }
    if (d > 0) { if (x === px) { mid.push(['add', B[y - 1]]); y--; } else { mid.push(['del', A[x - 1]]); x--; } }
  }
  return { ops: [...head, ...mid.reverse(), ...tail], approximate: false };
}
export function diffLines(a, b, { ignoreWhitespace = false, ignoreCase = false } = {}) {
  const la = a.split('\n'), lb = b.split('\n');
  const norm = (s) => { let t = s; if (ignoreWhitespace) t = t.replace(/\s+/g, ' ').trim(); if (ignoreCase) t = t.toLowerCase(); return t; };
  const ka = la.map(norm), kb = lb.map(norm);
  const { ops, approximate } = diffSeq(ka, kb);
  // map the normalised keys back to the original lines
  let i = 0, j = 0;
  const lines = ops.map(([type]) => {
    if (type === 'eq') { const r = { type, a: la[i], b: lb[j] }; i++; j++; return r; }
    if (type === 'del') { return { type, a: la[i++] }; }
    return { type, b: lb[j++] };
  });
  return { lines, approximate, added: lines.filter((l) => l.type === 'add').length, removed: lines.filter((l) => l.type === 'del').length };
}
export function wordDiff(a, b) {
  const tok = (s) => s.match(/\s+|[\p{L}\p{N}_]+|[^\s\p{L}\p{N}_]/gu) || [];
  const { ops } = diffSeq(tok(a), tok(b));
  const left = [], right = [];
  for (const [t, s] of ops) { if (t !== 'add') left.push({ s, changed: t === 'del' }); if (t !== 'del') right.push({ s, changed: t === 'add' }); }
  return { left, right };
}

// ---------- Text analysis ----------
const STOP = new Set('a about above after again all am an and any are as at be because been before being below between both but by can could did do does doing down during each few for from further had has have having he her here hers him his how i if in into is it its just me more most my no nor not now of off on once only or other our out over own same she should so some such than that the their them then there these they this those through to too under until up very was we were what when where which while who whom why will with would you your yours'.split(' '));
export function analyzeText(text) {
  const words = text.match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu) || [];
  const sentences = text.split(/[.!?]+(?=\s|$)/u).map((s) => s.trim()).filter((s) => /[\p{L}\p{N}]/u.test(s));
  const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim());
  const lines = text.length ? text.split('\n').length : 0;
  const counts = new Map();
  for (const w of words) { const k = w.toLowerCase(); if (k.length >= 3 && !STOP.has(k) && !/^\d+$/.test(k)) counts.set(k, (counts.get(k) || 0) + 1); }
  const keywords = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 10).map(([word, count]) => ({ word, count, pct: words.length ? Math.round((count / words.length) * 1000) / 10 : 0 }));
  const longest = words.reduce((l, w) => (w.length > l.length ? w : l), '');
  return {
    words: words.length, characters: [...text].length, charactersNoSpaces: [...text.replace(/\s/gu, '')].length,
    sentences: sentences.length, paragraphs: paragraphs.length, lines, longest,
    avgWord: words.length ? Math.round((words.join('').length / words.length) * 10) / 10 : 0,
    readingMinutes: words.length / 225, speakingMinutes: words.length / 130, keywords,
  };
}
export function minutesLabel(m) {
  if (m < 1 / 60) return m === 0 ? '0 sec' : '1 sec';
  if (m < 1) return `${Math.round(m * 60)} sec`;
  const mins = Math.floor(m), secs = Math.round((m - mins) * 60);
  return secs ? `${mins} min ${secs} sec` : `${mins} min`;
}

// ---------- Case conversion ----------
const SMALL = new Set(['a', 'an', 'the', 'and', 'but', 'or', 'for', 'nor', 'on', 'at', 'to', 'by', 'of', 'in', 'as', 'via', 'vs']);
export const wordsOf = (text) => text.match(/\p{Lu}+(?!\p{Ll})|\p{Lu}?\p{Ll}+|\p{N}+/gu) || [];
const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
export const CASES = [
  ['upper', 'UPPER CASE'], ['lower', 'lower case'], ['title', 'Title Case'], ['sentence', 'Sentence case'],
  ['camel', 'camelCase'], ['pascal', 'PascalCase'], ['snake', 'snake_case'], ['kebab', 'kebab-case'], ['constant', 'CONSTANT_CASE'], ['dot', 'dot.case'],
  ['slug', 'url-slug'], ['alternating', 'aLtErNaTiNg'], ['inverse', 'iNVERSE'], ['reverse', 'Reverse text'], ['trim', 'Tidy spaces'],
];
export function convertCase(text, mode) {
  const w = () => wordsOf(text).map((x) => x.toLowerCase());
  switch (mode) {
    case 'upper': return text.toUpperCase();
    case 'lower': return text.toLowerCase();
    case 'title': {
      const parts = text.toLowerCase().split(/(\s+)/);
      const real = parts.map((p, i) => ({ p, i })).filter((x) => /\S/.test(x.p));
      return parts.map((p, i) => { if (!/\S/.test(p)) return p; const idx = real.findIndex((x) => x.i === i); const edge = idx === 0 || idx === real.length - 1; return !edge && SMALL.has(p) ? p : p.charAt(0).toUpperCase() + p.slice(1); }).join('');
    }
    case 'sentence': return text.toLowerCase().replace(/(^\s*|[.!?]\s+)(\p{Ll})/gu, (m, a, b) => a + b.toUpperCase());
    case 'camel': return w().map((x, i) => (i ? cap(x) : x)).join('');
    case 'pascal': return w().map(cap).join('');
    case 'snake': return w().join('_');
    case 'kebab': return w().join('-');
    case 'constant': return w().join('_').toUpperCase();
    case 'dot': return w().join('.');
    case 'slug': return text.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    case 'alternating': { let i = 0; return [...text].map((c) => (/\p{L}/u.test(c) ? (i++ % 2 ? c.toUpperCase() : c.toLowerCase()) : c)).join(''); }
    case 'inverse': return [...text].map((c) => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase())).join('');
    case 'reverse': return [...text].reverse().join('');
    case 'trim': return text.replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').replace(/\n{3,}/g, '\n\n').trim();
    default: return text;
  }
}

// ---------- Timestamps ----------
export function parseTimestampInput(input) {
  const s = String(input).trim();
  if (!s) return { error: 'Enter a Unix timestamp or a date.' };
  if (/^-?\d+(\.\d+)?$/.test(s)) {
    const n = Number(s), a = Math.abs(n);
    const [div, unit] = a < 1e11 ? [1, 'seconds'] : a < 1e14 ? [1e3, 'milliseconds'] : a < 1e17 ? [1e6, 'microseconds'] : [1e9, 'nanoseconds'];
    const ms = unit === 'seconds' ? n * 1000 : n / (div / 1e3);
    if (!Number.isFinite(ms) || Math.abs(ms) > 8.64e15) return { error: 'That number is outside the range of dates.' };
    return { ms: Math.round(ms), unit };
  }
  const t = Date.parse(s);
  if (Number.isNaN(t)) return { error: 'This is not a recognised timestamp or date. Try 1700000000 or 2024-05-01T10:30:00Z.' };
  return { ms: t, unit: 'date text' };
}
export function formatInZone(ms, timeZone) {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23', weekday: 'long', timeZoneName: 'short' }).formatToParts(new Date(ms));
  const g = (t) => parts.find((p) => p.type === t)?.value;
  return { text: `${g('year')}-${g('month')}-${g('day')} ${g('hour')}:${g('minute')}:${g('second')}`, weekday: g('weekday'), zone: g('timeZoneName') };
}
export function relativeTime(ms, now = Date.now()) {
  const diff = (ms - now) / 1000, abs = Math.abs(diff);
  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
  const steps = [['year', 31557600], ['month', 2629800], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
  for (const [u, s] of steps) if (abs >= s) return rtf.format(Math.round(diff / s), u);
  return rtf.format(Math.round(diff), 'second');
}
export function dayOfYear(ms) { const d = new Date(ms); return Math.floor((Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - Date.UTC(d.getUTCFullYear(), 0, 0)) / 86400000); }

/** Turns a wall-clock time written for a given time zone (for example "2024-01-16 04:30") into a Unix time in milliseconds. */
export function zonedToEpoch(str, timeZone) {
  const m = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::(\d{2}))?$/.exec(str.trim());
  if (!m) return NaN;
  const asUtc = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +(m[6] || 0));
  const offset = (ms) => {
    const mm = /^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2}):(\d{2})$/.exec(formatInZone(ms, timeZone).text);
    return Date.UTC(+mm[1], +mm[2] - 1, +mm[3], +mm[4], +mm[5], +mm[6]) - ms;
  };
  let guess = asUtc - offset(asUtc);
  guess = asUtc - offset(guess);
  return guess;
}
