import assert from 'node:assert/strict';
import { searchTools } from '../src/lib/search.js';
const t = [
  { title: 'Merge PDF', short: 'Combine PDFs', keywords: ['combine pdf'] },
  { title: 'Image Compressor', short: 'Shrink photos', keywords: ['reduce image size'] },
  { title: 'QR Code Generator', short: 'Make QR codes', keywords: ['wifi qr code'] },
];
assert.equal(searchTools(t, 'merge')[0].title, 'Merge PDF');
assert.equal(searchTools(t, 'wifi')[0].title, 'QR Code Generator');
assert.equal(searchTools(t, 'compress image')[0].title, 'Image Compressor');
assert.equal(searchTools(t, 'zzz').length, 0);
assert.equal(searchTools(t, '').length, 3);
console.log('Search tests passed');
