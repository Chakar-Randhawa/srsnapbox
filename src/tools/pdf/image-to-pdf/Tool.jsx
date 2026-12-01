'use client';
import { useEffect, useRef, useState } from 'react';
import FileDrop from '@/components/FileDrop';
import { canvasToBlob, blobBytes, downloadBytes, formatBytes } from '@/lib/pdf/engine';
import { loadBitmap, resizeCanvas, flatten } from '@/lib/image/browser';
import { imagesToPdf } from '@/lib/pdf/ops';
import { useTask, Notice } from '@/lib/ui';

let uid = 0;

async function toEmbeddable(file, quality, maxSide) {
  // Drawing through a canvas applies the photo's EXIF rotation and converts WebP, GIF, BMP and AVIF.
  const bmp = await loadBitmap(file);
  const k = maxSide ? Math.min(1, maxSide / Math.max(bmp.width, bmp.height)) : 1;
  let canvas = resizeCanvas(bmp, Math.max(1, Math.round(bmp.width * k)), Math.max(1, Math.round(bmp.height * k)));
  bmp.close?.();
  const png = file.type === 'image/png';
  if (!png) canvas = flatten(canvas);
  const blob = await canvasToBlob(canvas, png ? 'image/png' : 'image/jpeg', quality);
  canvas.width = canvas.height = 0;
  return { bytes: await blobBytes(blob), type: png ? 'png' : 'jpg' };
}

export default function ImageToPdfTool() {
  const [items, setItems] = useState([]);
  const [size, setSize] = useState('a4');
  const [orientation, setOrientation] = useState('auto');
  const [margin, setMargin] = useState(10);
  const [quality, setQuality] = useState(0.92);
  const [maxSide, setMaxSide] = useState(0);
  const [drag, setDrag] = useState(null);
  const { busy, error, run, cancel } = useTask();
  const urls = useRef([]);
  useEffect(() => () => urls.current.forEach(URL.revokeObjectURL), []);

  const add = (files) => {
    const next = files.map((f) => { const url = URL.createObjectURL(f); urls.current.push(url); return { id: ++uid, file: f, url }; });
    setItems((c) => [...c, ...next]);
  };
  const move = (from, to) => setItems((c) => {
    if (to < 0 || to >= c.length) return c;
    const n = c.slice(); const [x] = n.splice(from, 1); n.splice(to, 0, x); return n;
  });

  const build = () => run(async (ctl) => {
    const prepared = [];
    for (const it of items) {
      ctl.check();
      try { prepared.push(await toEmbeddable(it.file, quality, maxSide)); }
      catch { throw new Error(`"${it.file.name}" could not be read as an image.`); }
    }
    const pt = Math.round(margin * 2.835);
    downloadBytes(await imagesToPdf(prepared, { size, orientation, margin: pt }), 'images.pdf');
  });

  return (
    <div className="space-y-4">
      <FileDrop accept="image/*" sample="image" multiple title="Choose images" hint="JPG, PNG, WebP, GIF, BMP and other formats your browser can open." onFiles={add} />
      <Notice error={error} />
      {items.length > 0 && (
        <>
          <div className="panel grid gap-3 sm:grid-cols-3">
            <div><label className="label" htmlFor="iq">Photo quality</label>
              <select id="iq" className="field" value={quality} onChange={(e) => setQuality(+e.target.value)}>
                <option value="0.95">Highest (largest PDF)</option><option value="0.92">High (default)</option><option value="0.8">Medium</option><option value="0.65">Small file</option>
              </select></div>
            <div><label className="label" htmlFor="ms">Shrink large photos to</label>
              <select id="ms" className="field" value={maxSide} onChange={(e) => setMaxSide(+e.target.value)}>
                <option value="0">Keep full size</option><option value="3508">3508 px (A4 at 300 dpi)</option><option value="2480">2480 px (A4 at 210 dpi)</option><option value="1754">1754 px (A4 at 150 dpi)</option><option value="1240">1240 px (smallest)</option>
              </select></div>
            <div className="hidden sm:block" />
            <div><label className="label" htmlFor="sz">Page size</label>
              <select id="sz" className="field" value={size} onChange={(e) => setSize(e.target.value)}>
                <option value="a4">A4</option><option value="letter">US Letter</option><option value="fit">Same size as the image</option>
              </select></div>
            <div><label className="label" htmlFor="or">Orientation</label>
              <select id="or" className="field" value={orientation} disabled={size === 'fit'} onChange={(e) => setOrientation(e.target.value)}>
                <option value="auto">Automatic</option><option value="portrait">Portrait</option><option value="landscape">Landscape</option>
              </select></div>
            <div><label className="label" htmlFor="mg">Margin</label>
              <select id="mg" className="field" value={margin} onChange={(e) => setMargin(+e.target.value)}>
                <option value="0">None</option><option value="5">Small (5 mm)</option><option value="10">Medium (10 mm)</option><option value="20">Large (20 mm)</option>
              </select></div>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-5">
            {items.map((it, i) => (
              <li key={it.id} draggable onDragStart={() => setDrag(i)} onDragOver={(e) => e.preventDefault()} onDrop={() => { move(drag, i); setDrag(null); }} className="thumb">
                <div className="flex aspect-square w-full items-center justify-center overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={it.url} alt={it.file.name} className="max-h-full max-w-full" />
                </div>
                <p className="mt-1 w-full truncate text-xs text-muted" title={it.file.name}>{i + 1}. {it.file.name}</p>
                <p className="text-xs text-muted">{formatBytes(it.file.size)}</p>
                <div className="mt-2 grid w-full grid-cols-3 gap-1">
                  <button className="btn btn-sm px-0" onClick={() => move(i, i - 1)} aria-label="Move earlier">&lt;</button>
                  <button className="btn btn-sm px-0" onClick={() => move(i, i + 1)} aria-label="Move later">&gt;</button>
                  <button className="btn btn-sm px-0" onClick={() => setItems((c) => c.filter((x) => x.id !== it.id))} aria-label="Remove image">Del</button>
                </div>
              </li>
            ))}
          </ul>
          <div className="flex gap-2">
            <button className="btn" onClick={() => setItems([])}>Clear all</button>
            <button className="btn btn-primary" disabled={busy} onClick={build}>{busy ? 'Building PDF...' : `Create PDF (${items.length} pages)`}</button>
            {busy && <button type="button" className="btn ml-2" onClick={cancel}>Cancel</button>}
          </div>
        </>
      )}
    </div>
  );
}
