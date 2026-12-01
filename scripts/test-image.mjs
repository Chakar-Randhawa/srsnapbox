import assert from 'node:assert/strict';
import { autoEnhance, smsString, vcardString, adjustPixels, fitWithin, extractPalette, buildIco, wifiString, parseExif, textOn } from '../src/lib/image/pure.js';

assert.deepEqual(fitWithin(4000, 3000, 1000, 1000), { w: 1000, h: 750 });
assert.deepEqual(fitWithin(800, 600, 1000, 1000), { w: 800, h: 600 });
assert.deepEqual(fitWithin(800, 600, 0, 300), { w: 400, h: 300 });

const px = new Uint8ClampedArray(400 * 4);
for (let i = 0; i < 400; i++) { const red = i < 300; px.set(red ? [220, 20, 20, 255] : [10, 30, 200, 255], i * 4); }
const pal = extractPalette(px, 2);
assert.equal(pal.length, 2); assert.equal(pal[0].hex, '#DC1414'); assert.ok(Math.abs(pal[0].share - 0.75) < 0.01); assert.equal(pal[1].hex, '#0A1EC8');
assert.equal(textOn([255, 255, 255]), '#1D2733'); assert.equal(textOn([0, 0, 0]), '#FFFFFF');

const ico = buildIco([{ size: 16, bytes: new Uint8Array([1, 2, 3]) }, { size: 256, bytes: new Uint8Array([4, 5]) }]);
const dv = new DataView(ico.buffer);
assert.equal(dv.getUint16(2, true), 1); assert.equal(dv.getUint16(4, true), 2);
assert.equal(ico[6], 16); assert.equal(ico[22], 0); assert.equal(dv.getUint32(6 + 12, true), 38); assert.equal(ico[38], 1); assert.equal(ico[41], 4);

assert.equal(wifiString({ ssid: 'Home', password: 'pa;ss', security: 'WPA' }), 'WIFI:T:WPA;S:Home;P:pa\\;ss;;');
assert.equal(wifiString({ ssid: 'Cafe', security: 'nopass' }), 'WIFI:T:nopass;S:Cafe;;');
assert.equal(wifiString({ ssid: 'X', password: 'y', hidden: true }), 'WIFI:T:WPA;S:X;P:y;H:true;;');

// Build a little-endian EXIF JPEG by hand: Make, Orientation, GPS 31°30'N 74°21'E
const t = new Uint8Array(158); const d = new DataView(t.buffer);
t.set([0x49, 0x49]); d.setUint16(2, 42, true); d.setUint32(4, 8, true);
const entry = (o, tag, type, count, v) => { d.setUint16(o, tag, true); d.setUint16(o + 2, type, true); d.setUint32(o + 4, count, true); if (type === 3) d.setUint16(o + 8, v, true); else d.setUint32(o + 8, v, true); };
d.setUint16(8, 3, true);
entry(10, 0x010f, 2, 6, 50); entry(22, 0x0112, 3, 1, 6); entry(34, 0x8825, 4, 1, 56);
t.set([...'Canon'].map((c) => c.charCodeAt(0)), 50);
d.setUint16(56, 4, true);
entry(58, 1, 2, 2, 0); t[66] = 0x4e; // 'N'
entry(70, 2, 5, 3, 110);
entry(82, 3, 2, 2, 0); t[90] = 0x45; // 'E'
entry(94, 4, 5, 3, 134);
[[31, 1], [30, 1], [0, 1]].forEach(([n, dn], i) => { d.setUint32(110 + i * 8, n, true); d.setUint32(114 + i * 8, dn, true); });
[[74, 1], [21, 1], [0, 1]].forEach(([n, dn], i) => { d.setUint32(134 + i * 8, n, true); d.setUint32(138 + i * 8, dn, true); });
const body = new Uint8Array([0x45, 0x78, 0x69, 0x66, 0, 0, ...t]);
const len = body.length + 2;
const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe1, len >> 8, len & 255, ...body, 0xff, 0xd9]);
const ex = parseExif(jpeg);
assert.equal(ex.make, 'Canon'); assert.equal(ex.orientation, 6);
assert.ok(Math.abs(ex.gps.lat - 31.5) < 1e-9); assert.ok(Math.abs(ex.gps.lon - 74.35) < 1e-9);
assert.equal(parseExif(new Uint8Array([0xff, 0xd8, 0xff, 0xd9])), null);
assert.equal(parseExif(new Uint8Array([1, 2, 3])), null);
assert.deepEqual(fitWithin(800, 600, 1600, 1600, true), { w: 1600, h: 1200 });
const a = new Uint8ClampedArray([200, 100, 50, 255]);
adjustPixels(a, { gray: true }); assert.equal(a[0], a[1]); assert.equal(a[1], a[2]); assert.equal(a[3], 255);
const b = new Uint8ClampedArray([100, 100, 100, 255]); adjustPixels(b, { b: 20 }); assert.ok(b[0] > 100);
const c = new Uint8ClampedArray([100, 100, 100, 255]); adjustPixels(c, {}); assert.deepEqual([...c], [100, 100, 100, 255]);
// auto enhance stretches a dull image
const dull = new Uint8ClampedArray(2000 * 4);
for (let i = 0; i < 2000; i++) { const v = 80 + Math.round((i / 1999) * 90); dull.set([v, v, v, 255], i * 4); }
const sug = autoEnhance(dull);
assert.ok(sug.c > 15, 'contrast should rise for a flat image');
const fixed = adjustPixels(new Uint8ClampedArray(dull), { ...sug, s: 0 });
let mn = 255, mx = 0; for (let i = 0; i < fixed.length; i += 4) { mn = Math.min(mn, fixed[i]); mx = Math.max(mx, fixed[i]); }
assert.ok(mn < 25 && mx > 200, `range after enhance ${mn}-${mx}`);
assert.ok(mx - mn > 170, 'tonal range should roughly double');
const full = new Uint8ClampedArray(400); for (let i = 0; i < 100; i++) full.set([i * 2.55, i * 2.55, i * 2.55, 255], i * 4);
const gentle = autoEnhance(full);
assert.ok(Math.abs(gentle.c) <= 3 && Math.abs(gentle.b) <= 3, 'an already full-range image must be left almost alone');
assert.equal(smsString('+1 555 123', 'Hi there'), 'SMSTO:+1555123:Hi there');
const vc = vcardString({ first: 'Ana', last: 'Khan', org: 'Acme, Inc', phone: '+92 300 1234567', email: 'a@x.com' });
assert.ok(vc.startsWith('BEGIN:VCARD\nVERSION:3.0\nN:Khan;Ana;;;\nFN:Ana Khan')); assert.ok(vc.includes('ORG:Acme\\, Inc')); assert.ok(vc.includes('TEL;TYPE=CELL:+923001234567')); assert.ok(vc.endsWith('END:VCARD'));
console.log('All image helper tests passed');
