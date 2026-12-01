import assert from 'node:assert/strict';
import * as d from '../src/lib/dev/pure.js';
const te = (s) => new TextEncoder().encode(s);

// ---- JSON ----
let r = d.parseJson('{"a": 1,}');
assert.equal(r.ok, false); assert.equal(r.line, 1); assert.equal(r.col, 9); assert.match(r.message, /trailing commas/);
const e3 = d.parseJson('{"a":\n 1,\n "b": }'); assert.equal(e3.line, 3); assert.equal(e3.col, 7);
assert.equal(d.parseJson('').ok, false);
assert.match(d.parseJson("{'a': 1}").message, /Expected a property name in double quotes/);
assert.match(d.parseJson('[1, 2,]').message, /trailing commas/);
assert.match(d.parseJson('{"a" 1}').message, /Expected ":"/);
assert.match(d.parseJson('{"a": "x\ny"}').message, /raw line break/);
assert.match(d.parseJson('[01]').message, /after a number/);
assert.match(d.parseJson('{"a": 1} x').message, /after the end/);
assert.match(d.parseJson('[1 2]').message, /Expected "," or "\]"/);
assert.match(d.parseJson('{"a": "x').message, /never closed/);
assert.match(d.parseJson("[1, 'x']").message, /double quotes/);
assert.equal(d.parseJson('{"a": tru}').ok, false);
for (const good of ['0', '-1.5e+3', '"\\u00e9"', '[]', '{}', '[[],{"a":[null,true,false]}]', ' \n 1 ']) assert.equal(d.parseJson(good).ok, true, good);
// the scanner must agree with JSON.parse on what is valid
for (const s of ['[1,]', '{"a":1', '01', '1.', '.5', '+1', '"\t"', 'nul', '[]]', '{"a":1,"a":2}', '"\\x"', '', ' ', '[', '{"a"}']) assert.equal(d.parseJson(s).ok, (() => { try { JSON.parse(s); return true; } catch { return false; } })(), `disagreement on ${JSON.stringify(s)}`);
const fx = d.repairJson("{ // note\n  name: 'Ana', \"tags\": ['a', 'b',], /* x */ ok: true, url: \"http://x.y/z\",\n}");
assert.deepEqual(JSON.parse(fx.text), { name: 'Ana', tags: ['a', 'b'], ok: true, url: 'http://x.y/z' });
assert.deepEqual(fx.changes, { comments: 2, trailingCommas: 2, singleQuotes: 3, unquotedKeys: 3 });
assert.equal(JSON.stringify(d.sortKeysDeep({ b: 1, a: { d: 1, c: 2 } })), '{"a":{"c":2,"d":1},"b":1}');
assert.deepEqual(d.jsonStats({ a: [1, { b: 2 }], c: 3 }), { keys: 3, arrays: 1, objects: 2, depth: 3 });

// ---- Base64 ----
assert.equal(d.encodeText('héllo wörld ✓'), 'aMOpbGxvIHfDtnJsZCDinJM=');
assert.equal(d.decodeText('aMOpbGxvIHfDtnJsZCDinJM='), 'héllo wörld ✓');
assert.equal(d.encodeText('???>>>', { urlSafe: true, pad: false }), 'Pz8_Pj4-');
assert.equal(d.decodeText('Pz8_Pj4-'), '???>>>');
assert.equal(d.decodeText('data:text/plain;base64,aGk='), 'hi');
assert.throws(() => d.decodeText('not base64!!'), /valid Base64/);
assert.throws(() => d.decodeText('/9j/4A=='), /not UTF-8/);
assert.equal(d.sniffType(d.b64ToBytes('iVBORw0KGgo=')).ext, 'png');

// ---- Passwords ----
for (let i = 0; i < 200; i++) { const p = d.generatePassword({ length: 12 }); assert.equal(p.length, 12); assert.ok(/[a-z]/.test(p) && /[A-Z]/.test(p) && /\d/.test(p) && /[^a-zA-Z0-9]/.test(p), p); }
assert.ok(!/[Il1O0o]/.test(d.generatePassword({ length: 200, avoidAmbiguous: true })));
assert.throws(() => d.generatePassword({ lower: false, upper: false, digits: false, symbols: false }));
const counts = new Array(10).fill(0); for (let i = 0; i < 20000; i++) counts[d.randomInt(10)]++;
assert.ok(counts.every((c) => c > 1700 && c < 2300), `skewed: ${counts}`);
assert.equal(d.estimateStrength('password').level, 0); assert.ok(d.estimateStrength('P@ssw0rd').level <= 1);
assert.equal(d.estimateStrength('123456').level, 0); assert.ok(d.estimateStrength(d.generatePassword({ length: 20 })).level >= 3);
assert.ok(d.estimateStrength('correct horse battery staple').bits > 60);
assert.equal(d.humanDuration(0.1), 'instantly'); assert.equal(d.humanDuration(3600 * 5), '5 hours');

// ---- Hashes ----
assert.equal(d.toHex(d.md5(te(''))), 'd41d8cd98f00b204e9800998ecf8427e');
assert.equal(d.toHex(d.md5(te('abc'))), '900150983cd24fb0d6963f7d28e17f72');
assert.equal(d.toHex(d.md5(te('The quick brown fox jumps over the lazy dog'))), '9e107d9d372bb6826bd81d3542a419d6');
assert.equal(d.toHex(d.md5(te('a'.repeat(1000)))), 'cabe45dcc9ae5b66ba86600cca6b8ba8');
assert.equal(await d.hashHex('SHA-256', te('abc')), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
assert.equal(await d.hashHex('SHA-1', te('abc')), 'a9993e364706816aba3e25717850c26c9cd0d89d');
assert.equal(await d.hmacHex('SHA-256', te('key'), te('The quick brown fox jumps over the lazy dog')), 'f7bc83f430538424b13298e6aa6fb143ef4d59a14946175997479dbc2d1a3cd8');

// ---- JWT (the well-known example token from jwt.io) ----
const jwt = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';
const dj = d.decodeJwt(jwt);
assert.equal(dj.header.alg, 'HS256'); assert.equal(dj.payload.name, 'John Doe');
assert.equal((await d.verifyHmacJwt(jwt, 'your-256-bit-secret')).valid, true);
assert.equal((await d.verifyHmacJwt(jwt, 'wrong')).valid, false);
assert.throws(() => d.decodeJwt('abc.def'), /three parts/);
assert.equal(d.jwtTimes({ exp: 1 }, 5000).status, 'Expired'); assert.equal(d.jwtTimes({ exp: 100 }, 5000).status, 'Not expired');

// ---- Regex ----
let m = d.matchAll('(?<y>\\d{4})-(\\d{2})', 'g', 'on 2024-05 and 2025-11', 100, '$<y>/$2');
assert.equal(m.matches.length, 2); assert.equal(m.matches[0].named.y, '2024'); assert.equal(m.replaced, 'on 2024/05 and 2025/11');
assert.equal(d.matchAll('a', '', 'aaa', 100).matches.length, 1);
assert.ok(d.matchAll('(', 'g', 'x', 10).error);
assert.equal(d.matchAll('', 'g', 'abc', 100).matches.length, 4);
assert.equal(d.matchAll('a', 'g', 'a'.repeat(50), 10).truncated, true);
const workerFn = new Function(`return (${d.matchAll.toString()})`)();
assert.equal(workerFn('b+', 'g', 'abbbc', 5).matches[0].text, 'bbb');

// ---- Diff ----
const ops = (a, b) => d.diffSeq(a, b).ops.map(([t, s]) => (t === 'eq' ? s : (t === 'add' ? '+' : '-') + s)).join(' ');
assert.equal(ops(['a', 'b', 'c'], ['a', 'x', 'c']), 'a -b +x c');
assert.equal(ops(['a', 'b', 'c', 'd'], ['b', 'c', 'e']), '-a b c -d +e');
assert.equal(ops([], ['x']), '+x'); assert.equal(ops(['x'], ['x']), 'x');
const dl = d.diffLines('one\ntwo\nthree', 'one\n2\nthree\nfour');
assert.equal(dl.added, 2); assert.equal(dl.removed, 1);
assert.equal(d.diffLines('A  b', 'a b', { ignoreCase: true, ignoreWhitespace: true }).added, 0);
const big1 = Array.from({ length: 3000 }, (_, i) => `line ${i}`), big2 = big1.slice(); big2.splice(1500, 3, 'changed'); big2.splice(10, 0, 'inserted');
const bd = d.diffSeq(big1, big2); assert.equal(bd.ops.filter((o) => o[0] === 'add').length, 2); assert.equal(bd.ops.filter((o) => o[0] === 'del').length, 3);
const wd = d.wordDiff('the quick brown fox', 'the slow brown dog');
assert.equal(wd.left.filter((x) => x.changed).map((x) => x.s).join('|'), 'quick|fox'); assert.equal(wd.right.filter((x) => x.changed).map((x) => x.s).join('|'), 'slow|dog');
for (let t = 0; t < 60; t++) { const rnd = (n) => Array.from({ length: n }, () => String.fromCharCode(97 + Math.floor(Math.random() * 4))); const A = rnd(Math.floor(Math.random() * 30)), B = rnd(Math.floor(Math.random() * 30)); const o = d.diffSeq(A, B).ops; assert.deepEqual(o.filter((x) => x[0] !== 'add').map((x) => x[1]), A); assert.deepEqual(o.filter((x) => x[0] !== 'del').map((x) => x[1]), B); }

// ---- Text analysis ----
const an = d.analyzeText("Hello world. This is a test, isn't it?\n\nSecond paragraph here! Hello again hello.");
assert.equal(an.words, 14); assert.equal(an.sentences, 4); assert.equal(an.paragraphs, 2); assert.equal(an.keywords[0].word, 'hello'); assert.equal(an.keywords[0].count, 3);
assert.equal(d.analyzeText('').words, 0); assert.equal(d.analyzeText('héllo wörld ✓ 日本語').words, 3);
assert.equal(d.minutesLabel(2.5), '2 min 30 sec'); assert.equal(d.minutesLabel(0.5), '30 sec');

// ---- Case ----
const c = (t, md) => d.convertCase(t, md);
assert.equal(c('hello World_foo-bar', 'camel'), 'helloWorldFooBar'); assert.equal(c('hello World', 'pascal'), 'HelloWorld');
assert.equal(c('XMLHttpRequest id', 'snake'), 'xml_http_request_id'); assert.equal(c('Hello World', 'kebab'), 'hello-world');
assert.equal(c('hello world', 'constant'), 'HELLO_WORLD'); assert.equal(c('the lord of the rings', 'title'), 'The Lord of the Rings');
assert.equal(c('HELLO. wORLD! ok', 'sentence'), 'Hello. World! Ok'); assert.equal(c('Crème brûlée, Please!', 'slug'), 'creme-brulee-please');
assert.equal(c('abc', 'reverse'), 'cba'); assert.equal(c('  a   b \n\n\n\n c ', 'trim'), 'a b\n\nc'); assert.equal(c('Ab', 'inverse'), 'aB');

// ---- Timestamps ----
assert.deepEqual(d.parseTimestampInput('1700000000'), { ms: 1700000000000, unit: 'seconds' });
assert.deepEqual(d.parseTimestampInput('1700000000123'), { ms: 1700000000123, unit: 'milliseconds' });
assert.equal(d.parseTimestampInput('1700000000123456').unit, 'microseconds');
assert.equal(d.parseTimestampInput('2024-05-01T10:30:00Z').ms, Date.UTC(2024, 4, 1, 10, 30));
assert.ok(d.parseTimestampInput('nonsense').error);
assert.equal(d.formatInZone(Date.UTC(2024, 0, 15, 23, 30), 'Asia/Karachi').text, '2024-01-16 04:30:00');
assert.equal(d.formatInZone(Date.UTC(2024, 0, 15, 23, 30), 'UTC').weekday, 'Monday');
assert.equal(d.relativeTime(1000 * 3600 * 3 + 5000, 5000), 'in 3 hours'); assert.equal(d.dayOfYear(Date.UTC(2024, 2, 1)), 61);
assert.equal(d.zonedToEpoch('2024-01-16T04:30', 'Asia/Karachi'), Date.UTC(2024, 0, 15, 23, 30));
assert.equal(d.zonedToEpoch('2024-07-01T12:00', 'America/New_York'), Date.UTC(2024, 6, 1, 16, 0));
assert.equal(d.zonedToEpoch('2024-01-01 00:00:30', 'UTC'), Date.UTC(2024, 0, 1, 0, 0, 30));
assert.ok(Number.isNaN(d.zonedToEpoch('nope', 'UTC')));
console.log('All developer tool logic tests passed');
