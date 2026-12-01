'use client';
import { useEffect, useRef, useState } from 'react';
import FileDrop from '@/components/FileDrop';
import { readFile, openPdf, openError, renderPage, downloadBytes, baseName } from '@/lib/pdf/engine';
import { placeSignature, parseRanges } from '@/lib/pdf/ops';
import { useTask, Notice } from '@/lib/ui';

const FONTS = [
  ['Script', '"Segoe Script","Snell Roundhand","Brush Script MT","Apple Chancery",cursive'],
  ['Handwritten', '"Bradley Hand","Segoe Print","Comic Sans MS",cursive'],
  ['Formal italic', 'Georgia,"Times New Roman",serif'],
];
const INK = '#0B1F4A';

function trim(canvas) {
  const { width: w, height: h } = canvas;
  const d = canvas.getContext('2d').getImageData(0, 0, w, h).data;
  let x0 = w, y0 = h, x1 = 0, y1 = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 12) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (x1 <= x0 || y1 <= y0) return null;
  const pad = 6, out = document.createElement('canvas');
  out.width = x1 - x0 + pad * 2; out.height = y1 - y0 + pad * 2;
  out.getContext('2d').drawImage(canvas, x0, y0, x1 - x0, y1 - y0, pad, pad, x1 - x0, y1 - y0);
  return out;
}
const toSig = (canvas) => { const t = trim(canvas); return t ? { url: t.toDataURL('image/png'), ratio: t.height / t.width } : null; };

export default function SignTool() {
  const [doc, setDoc] = useState(null);
  const [page, setPage] = useState(1);
  const [preview, setPreview] = useState('');
  const [tab, setTab] = useState('draw');
  const [sig, setSig] = useState(null);
  const [pos, setPos] = useState({ x: 0.55, y: 0.8 });
  const [width, setWidth] = useState(0.28);
  const [scope, setScope] = useState('this');
  const [ink, setInk] = useState(INK);
  const [rangeText, setRangeText] = useState('');
  const [typed, setTyped] = useState('');
  const [font, setFont] = useState(0);
  const pad = useRef(null);
  const drawing = useRef(false);
  const box = useRef(null);
  const dragRef = useRef(null);
  const { busy, error, run, setError } = useTask();
  useEffect(() => () => doc?.pdf?.destroy(), [doc]);

  const load = (files) => run(async () => {
    const f = files[0];
    try { const bytes = await readFile(f); const pdf = await openPdf(bytes); setDoc({ name: f.name, bytes, pdf, count: pdf.numPages }); setPage(1); }
    catch (e) { throw new Error(openError(e, f.name)); }
  });

  useEffect(() => {
    if (!doc) return;
    let dead = false;
    setPreview('');
    (async () => {
      const p = await doc.pdf.getPage(page);
      const canvas = await renderPage(doc.pdf, page, { scale: Math.min(2, 900 / p.getViewport({ scale: 1 }).width) });
      if (!dead) setPreview(canvas.toDataURL('image/jpeg', 0.85));
    })().catch(() => {});
    return () => { dead = true; };
  }, [doc, page]);

  // drawing pad
  const padPoint = (e) => { const c = pad.current, r = c.getBoundingClientRect(); return [(e.clientX - r.left) * (c.width / r.width), (e.clientY - r.top) * (c.height / r.height)]; };
  const pdown = (e) => { e.currentTarget.setPointerCapture(e.pointerId); drawing.current = true; const ctx = pad.current.getContext('2d'); const [x, y] = padPoint(e); ctx.lineWidth = 4; ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = ink; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 0.1, y + 0.1); ctx.stroke(); };
  const pmove = (e) => { if (!drawing.current) return; const ctx = pad.current.getContext('2d'); const [x, y] = padPoint(e); ctx.lineTo(x, y); ctx.stroke(); };
  const pup = () => { drawing.current = false; };
  const clearPad = () => pad.current?.getContext('2d').clearRect(0, 0, pad.current.width, pad.current.height);

  const useDrawn = () => { const s = toSig(pad.current); if (!s) return setError('Draw your signature in the box first.'); setError(''); setSig(s); };
  const useTyped = () => {
    if (!typed.trim()) return setError('Type your name first.');
    const c = document.createElement('canvas'); c.width = 1400; c.height = 360;
    const ctx = c.getContext('2d'); ctx.fillStyle = ink; ctx.textBaseline = 'middle'; ctx.font = `italic 150px ${FONTS[font][1]}`; ctx.fillText(typed.trim(), 40, 180, 1320);
    setError(''); setSig(toSig(c));
  };
  const useUpload = (files) => run(async () => {
    const bmp = await createImageBitmap(files[0]);
    const c = document.createElement('canvas'); const k = Math.min(1, 1200 / bmp.width);
    c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    const ctx = c.getContext('2d'); ctx.drawImage(bmp, 0, 0, c.width, c.height);
    const img = ctx.getImageData(0, 0, c.width, c.height);
    for (let i = 0; i < img.data.length; i += 4) { const lum = (img.data[i] + img.data[i + 1] + img.data[i + 2]) / 3; if (lum > 225) img.data[i + 3] = 0; }
    ctx.putImageData(img, 0, 0);
    const s = toSig(c); if (!s) throw new Error('No ink was found in that image. Use a dark signature on a light background.'); setSig(s);
  });

  // dragging the signature on the page
  const hFrac = () => { const r = box.current.getBoundingClientRect(); return width * sig.ratio * (r.width / r.height); };
  const sdown = (e) => { e.preventDefault(); e.currentTarget.setPointerCapture(e.pointerId); dragRef.current = { sx: e.clientX, sy: e.clientY, p: pos }; };
  const smove = (e) => {
    if (!dragRef.current) return;
    const r = box.current.getBoundingClientRect(), d = dragRef.current;
    setPos({ x: Math.min(1 - width, Math.max(0, d.p.x + (e.clientX - d.sx) / r.width)), y: Math.min(1 - hFrac(), Math.max(0, d.p.y + (e.clientY - d.sy) / r.height)) });
  };
  const sup = () => { dragRef.current = null; };

  const apply = () => run(async () => {
    if (!sig) throw new Error('Create a signature first.');
    const png = new Uint8Array(await (await fetch(sig.url)).arrayBuffer());
    const pages = scope === 'all' ? [...Array(doc.count).keys()] : scope === 'custom' ? parseRanges(rangeText, doc.count) : [page - 1];
    downloadBytes(await placeSignature(doc.bytes, pages, png, { x: pos.x, y: pos.y, w: width }), `${baseName(doc.name)}-signed.pdf`);
  });

  if (!doc) return (<div className="space-y-4"><FileDrop accept=".pdf,application/pdf" sample="pdf" title="Choose a PDF" onFiles={load} /><Notice error={error} /></div>);

  return (
    <div className="grid gap-4 lg:grid-cols-[340px_1fr]">
      <div className="space-y-4">
        <div className="panel space-y-3">
          <div className="flex items-center gap-2 text-xs text-muted">Ink {[['#0B1F4A', 'Navy'], ['#111111', 'Black'], ['#1D4ED8', 'Blue']].map(([c, n]) => <button key={c} type="button" aria-label={`${n} ink`} aria-pressed={ink === c} onClick={() => setInk(c)} className={`h-6 w-6 rounded-full border-2 ${ink === c ? 'border-accent' : 'border-line'}`} style={{ background: c }} />)}</div>
          <div role="tablist" className="grid grid-cols-3 gap-1">
            {[['draw', 'Draw'], ['type', 'Type'], ['upload', 'Upload']].map(([k, l]) => (
              <button key={k} role="tab" aria-selected={tab === k} className={`btn btn-sm ${tab === k ? 'btn-primary' : ''}`} onClick={() => { setTab(k); setError(''); }}>{l}</button>
            ))}
          </div>
          <div className={tab === 'draw' ? 'space-y-3' : 'hidden'}>
            <canvas ref={pad} width={900} height={300} className="w-full rounded border border-line bg-[#fff]" style={{ touchAction: 'none', cursor: 'crosshair' }}
                    onPointerDown={pdown} onPointerMove={pmove} onPointerUp={pup} onPointerCancel={pup} aria-label="Signature drawing area" />
            <div className="flex gap-2"><button className="btn btn-sm" onClick={clearPad}>Clear</button><button className="btn btn-sm btn-primary" onClick={useDrawn}>Use this signature</button></div>
          </div>
          {tab === 'type' && (<>
            <div><label className="label" htmlFor="tn">Your name</label><input id="tn" className="field" value={typed} onChange={(e) => setTyped(e.target.value)} /></div>
            <div><label className="label" htmlFor="tf">Style</label>
              <select id="tf" className="field" value={font} onChange={(e) => setFont(+e.target.value)}>{FONTS.map((f, i) => <option key={f[0]} value={i}>{f[0]}</option>)}</select></div>
            {typed && <p className="rounded border border-line bg-[#fff] px-3 py-2 text-2xl italic" style={{ fontFamily: FONTS[font][1], color: ink }}>{typed}</p>}
            <button className="btn btn-sm btn-primary" onClick={useTyped}>Use this signature</button>
          </>)}
          {tab === 'upload' && <FileDrop compact accept="image/*" sample="image" title="Choose an image" hint="A dark signature on white or transparent works best." onFiles={useUpload} />}
          {sig && (<div className="rounded border border-line bg-[#fff] p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={sig.url} alt="Your signature" className="mx-auto max-h-16" /></div>)}
        </div>
        <div className="panel space-y-3">
          <div><label className="label" htmlFor="sw">Signature size</label><input id="sw" type="range" min="0.1" max="0.6" step="0.01" className="w-full" value={width} onChange={(e) => setWidth(+e.target.value)} /></div>
          <div><label className="label" htmlFor="sc">Apply to</label>
            <select id="sc" className="field" value={scope} onChange={(e) => setScope(e.target.value)}><option value="this">This page only</option><option value="all">Every page (same position)</option><option value="custom">Chosen pages (same position)</option></select></div>
          {scope === 'custom' && <div><label className="label" htmlFor="sr">Pages</label><input id="sr" className="field" placeholder={`1-${doc.count}`} value={rangeText} onChange={(e) => setRangeText(e.target.value)} /></div>}
          <Notice error={error} />
          <button className="btn btn-primary w-full" disabled={busy || !sig} onClick={apply}>{busy ? 'Signing...' : 'Sign and download'}</button>
        </div>
      </div>
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button className="btn btn-sm" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
            <span className="text-sm">Page {page} of {doc.count}</span>
            <button className="btn btn-sm" disabled={page >= doc.count} onClick={() => setPage(page + 1)}>Next</button>
          </div>
          <button className="btn btn-sm" onClick={() => { setDoc(null); setError(''); }}>Choose another file</button>
        </div>
        {!sig && <p className="text-sm text-muted">Create a signature on the left, then drag it into place on the page.</p>}
        {preview ? (
          <div ref={box} className="relative mx-auto max-w-[900px] select-none overflow-hidden rounded border border-line">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview} alt={`Page ${page}`} className="block w-full" draggable={false} />
            {sig && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={sig.url} alt="Signature, drag to move" draggable={false} onPointerDown={sdown} onPointerMove={smove} onPointerUp={sup} onPointerCancel={sup}
                   className="absolute cursor-move outline outline-1 outline-dashed outline-accent" style={{ left: `${pos.x * 100}%`, top: `${pos.y * 100}%`, width: `${width * 100}%`, touchAction: 'none' }} />
            )}
          </div>
        ) : <div className="aspect-[3/4] animate-pulse rounded bg-mist" />}
      </div>
    </div>
  );
}
