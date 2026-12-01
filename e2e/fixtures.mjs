// Sample files for the browser tests, built in Node (no external assets).
import { PDFDocument, StandardFonts, degrees } from 'pdf-lib';
import jpeg from 'jpeg-js';
import zlib from 'node:zlib';

export async function textPdf(pages = 3, { title = 'Quarterly report', author = 'Jane Doe', email = true, rotate = 0 } = {}) {
  const d = await PDFDocument.create();
  d.setTitle(title); d.setAuthor(author); d.setProducer('Fixture Maker'); d.setCreator('Fixture Maker');
  const font = await d.embedFont(StandardFonts.Helvetica);
  for (let i = 1; i <= pages; i++) {
    const p = d.addPage([595, 842]);
    p.drawText(`Page ${i} of the sample document`, { x: 60, y: 760, size: 20, font });
    p.drawText('Lorem ipsum dolor sit amet, consectetur adipiscing elit.', { x: 60, y: 700, size: 12, font });
    if (email && i === 1) p.drawText('Contact: jane.doe@example.com for details', { x: 60, y: 650, size: 12, font });
    if (rotate) p.setRotation(degrees(rotate));
  }
  return Buffer.from(await d.save());
}

function crc32(buf) { let c, crc = ~0; for (let n = 0; n < buf.length; n++) { c = (crc ^ buf[n]) & 0xff; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; crc = (crc >>> 8) ^ c; } return ~crc >>> 0; }
export function png(w, h, pixel) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) { raw[y * (w * 4 + 1)] = 0; for (let x = 0; x < w; x++) { const [r, g, b, a] = pixel(x, y); raw.set([r, g, b, a], y * (w * 4 + 1) + 1 + x * 4); } }
  const chunk = (type, data) => { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td)); return Buffer.concat([len, td, crc]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}
export const gradientPng = (w = 600, h = 400) => png(w, h, (x, y) => [Math.round((x / w) * 255), Math.round((y / h) * 255), 160, x < 40 && y < 40 ? 0 : 255]);

export function gradientJpeg(w = 900, h = 600) {
  const data = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; const n = ((x * 7 + y * 13) % 29); data[i] = (x / w) * 220 + n; data[i + 1] = (y / h) * 200 + n; data[i + 2] = 120 + n * 3; data[i + 3] = 255; }
  return Buffer.from(jpeg.encode({ data, width: w, height: h }, 92).data);
}

/** Inserts an EXIF block (camera make and a GPS position of 31.5N 74.35E) right after the JPEG start marker. */
export function withExif(jpg) {
  const t = Buffer.alloc(158); t.write('II', 0); t.writeUInt16LE(42, 2); t.writeUInt32LE(8, 4);
  const entry = (o, tag, type, count, v) => { t.writeUInt16LE(tag, o); t.writeUInt16LE(type, o + 2); t.writeUInt32LE(count, o + 4); if (type === 3) t.writeUInt16LE(v, o + 8); else t.writeUInt32LE(v, o + 8); };
  t.writeUInt16LE(3, 8); entry(10, 0x010f, 2, 6, 50); entry(22, 0x0112, 3, 1, 1); entry(34, 0x8825, 4, 1, 56); t.write('Canon', 50);
  t.writeUInt16LE(4, 56); entry(58, 1, 2, 2, 0); t[66] = 0x4e; entry(70, 2, 5, 3, 110); entry(82, 3, 2, 2, 0); t[90] = 0x45; entry(94, 4, 5, 3, 134);
  [[31, 1], [30, 1], [0, 1]].forEach(([n, d], i) => { t.writeUInt32LE(n, 110 + i * 8); t.writeUInt32LE(d, 114 + i * 8); });
  [[74, 1], [21, 1], [0, 1]].forEach(([n, d], i) => { t.writeUInt32LE(n, 134 + i * 8); t.writeUInt32LE(d, 138 + i * 8); });
  const body = Buffer.concat([Buffer.from([0x45, 0x78, 0x69, 0x66, 0, 0]), t]);
  const seg = Buffer.concat([Buffer.from([0xff, 0xe1, (body.length + 2) >> 8, (body.length + 2) & 255]), body]);
  return Buffer.concat([jpg.subarray(0, 2), seg, jpg.subarray(2)]);
}

/** A PDF whose pages are big noisy pictures, so compression has something to remove. */
export async function imagePdf(pages = 2) {
  const d = await PDFDocument.create();
  for (let i = 0; i < pages; i++) {
    const img = await d.embedJpg(gradientJpeg(1400, 1000));
    const p = d.addPage([595, 842]); p.drawImage(img, { x: 20, y: 200, width: 555, height: 400 });
  }
  return Buffer.from(await d.save());
}
