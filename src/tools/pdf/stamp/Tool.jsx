'use client';
import { useEffect, useState } from 'react';
import FileDrop from '@/components/FileDrop';
import { readFile, openPdf, openError, renderPage, downloadBytes, baseName } from '@/lib/pdf/engine';
import { stampPdf, parseRanges } from '@/lib/pdf/ops';
import { loadBitmap, newCanvas } from '@/lib/image/browser';
import { canvasToBlob, blobBytes } from '@/lib/pdf/engine';
import { useTask, Notice } from '@/lib/ui';

export default function StampTool() {
  const [doc, setDoc] = useState(null);
  const [wmOn, setWmOn] = useState(true);
  const [wmKind, setWmKind] = useState('text');
  const [logo, setLogo] = useState(null);
  const [wm, setWm] = useState({ text: 'CONFIDENTIAL', size: 56, opacity: 20, rotation: 45, color: '#888888', layout: 'center', scale: 40, pages: '' });
  const [numOn, setNumOn] = useState(false);
  const [nm, setNm] = useState({ position: 'bottom-center', format: 'Page {n} of {total}', start: 1, size: 10, first: 1 });
  const [result, setResult] = useState(null);
  const { busy, error, run, setError } = useTask();
  useEffect(() => () => doc?.pdf?.destroy(), [doc]);

  const load = (files) => run(async () => {
    const f = files[0];
    try { const bytes = await readFile(f); const pdf = await openPdf(bytes); setDoc({ name: f.name, bytes, pdf, count: pdf.numPages }); setResult(null); }
    catch (e) { throw new Error(openError(e, f.name)); }
  });

  const pickLogo = (files) => run(async () => {
    const bmp = await loadBitmap(files[0]);
    const k = Math.min(1, 1000 / Math.max(bmp.width, bmp.height));
    const c = newCanvas(Math.round(bmp.width * k), Math.round(bmp.height * k));
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height); bmp.close?.();
    const blob = await canvasToBlob(c, 'image/png');
    setLogo({ name: files[0].name, bytes: await blobBytes(blob), type: 'png', url: URL.createObjectURL(blob) });
    setResult(null);
  });

  const apply = () => run(async () => {
    if (!wmOn && !numOn) throw new Error('Turn on a watermark, page numbers, or both.');
    if (wmOn && wmKind === 'text' && !wm.text.trim()) throw new Error('Type the watermark text.');
    if (wmOn && wmKind === 'image' && !logo) throw new Error('Choose the image to use as a watermark.');
    const firstPage = Math.max(1, Math.min(doc.count, Math.floor(+nm.first || 1)));
    const watermark = wmOn ? {
      text: wmKind === 'text' ? wm.text.trim() : '', image: wmKind === 'image' ? { bytes: logo.bytes, type: logo.type } : null,
      imageScale: +wm.scale / 100, size: +wm.size, opacity: +wm.opacity / 100, rotation: +wm.rotation, color: wm.color, layout: wm.layout,
      indexes: wm.pages.trim() ? parseRanges(wm.pages, doc.count) : null,
    } : null;
    const numbers = numOn ? { position: nm.position, format: nm.format, size: +nm.size, start: Math.max(0, Math.floor(+nm.start || 1)), first: firstPage - 1 } : null;
    const bytes = await stampPdf(doc.bytes, { watermark, numbers });
    const pdf = await openPdf(bytes);
    const canvas = await renderPage(pdf, Math.min(doc.count, Math.max(1, firstPage)), { scale: 1 });
    const preview = canvas.toDataURL('image/jpeg', 0.85);
    pdf.destroy();
    setResult({ bytes, preview, page: Math.min(doc.count, Math.max(1, firstPage)) });
  });

  if (!doc) return (<div className="space-y-4"><FileDrop accept=".pdf,application/pdf" sample="pdf" title="Choose a PDF" onFiles={load} /><Notice error={error} /></div>);

  const upd = (setter) => (k) => (e) => { setter((s) => ({ ...s, [k]: e.target.value })); setResult(null); };
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm"><span className="font-medium">{doc.name}</span> <span className="text-muted">({doc.count} pages)</span></p>
          <button className="btn btn-sm" onClick={() => { setDoc(null); setResult(null); setError(''); }}>Choose another file</button>
        </div>
        <fieldset className="panel space-y-3">
          <label className="flex items-center gap-2 font-medium"><input type="checkbox" checked={wmOn} onChange={(e) => { setWmOn(e.target.checked); setResult(null); }} /> Watermark</label>
          {wmOn && (
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2 flex gap-2" role="tablist">
                {[['text', 'Text'], ['image', 'Logo or image']].map(([k, l]) => <button key={k} role="tab" aria-selected={wmKind === k} className={`btn btn-sm ${wmKind === k ? 'btn-primary' : ''}`} onClick={() => { setWmKind(k); setResult(null); }}>{l}</button>)}
              </div>
              {wmKind === 'text' ? (<>
                <div className="sm:col-span-2"><label className="label" htmlFor="wt">Text</label><input id="wt" className="field" maxLength={60} value={wm.text} onChange={upd(setWm)('text')} /></div>
                <div><label className="label" htmlFor="wc">Colour</label><input id="wc" type="color" className="field p-1" value={wm.color} onChange={upd(setWm)('color')} /></div>
                <div><label className="label" htmlFor="ws">Size: {wm.size} pt</label><input id="ws" type="range" min="16" max="140" className="w-full" value={wm.size} onChange={upd(setWm)('size')} /></div>
              </>) : (
                <div className="sm:col-span-2 space-y-2">
                  <FileDrop compact accept="image/*" sample="image" title={logo ? 'Choose a different image' : 'Choose a logo or image'} hint="A PNG with a transparent background works best." onFiles={pickLogo} />
                  {logo && (<div className="flex items-center gap-3 text-sm">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={logo.url} alt="" className="h-12 w-12 rounded border border-line bg-mist object-contain" />{logo.name}</div>)}
                  <div><label className="label" htmlFor="wsc">Width: {wm.scale}% of the page</label><input id="wsc" type="range" min="10" max="100" className="w-full" value={wm.scale} onChange={upd(setWm)('scale')} /></div>
                </div>
              )}
              <div><label className="label" htmlFor="wl">Layout</label>
                <select id="wl" className="field" value={wm.layout} onChange={upd(setWm)('layout')}><option value="center">One, centered</option><option value="tile">Repeated across the page</option></select></div>
              <div><label className="label" htmlFor="wpg">Pages (blank = all)</label><input id="wpg" className="field" placeholder={`1-${doc.count}`} value={wm.pages} onChange={upd(setWm)('pages')} /></div>
              <div><label className="label" htmlFor="wo">Opacity: {wm.opacity}%</label><input id="wo" type="range" min="5" max="80" className="w-full" value={wm.opacity} onChange={upd(setWm)('opacity')} /></div>
              <div><label className="label" htmlFor="wr">Angle: {wm.rotation}°</label><input id="wr" type="range" min="0" max="90" className="w-full" value={wm.rotation} onChange={upd(setWm)('rotation')} /></div>
            </div>
          )}
        </fieldset>
        <fieldset className="panel space-y-3">
          <label className="flex items-center gap-2 font-medium"><input type="checkbox" checked={numOn} onChange={(e) => { setNumOn(e.target.checked); setResult(null); }} /> Page numbers</label>
          {numOn && (
            <div className="grid gap-3 sm:grid-cols-2">
              <div><label className="label" htmlFor="np">Position</label>
                <select id="np" className="field" value={nm.position} onChange={upd(setNm)('position')}>
                  <option value="bottom-center">Bottom centre</option><option value="bottom-right">Bottom right</option><option value="bottom-left">Bottom left</option>
                  <option value="top-center">Top centre</option><option value="top-right">Top right</option><option value="top-left">Top left</option>
                </select></div>
              <div><label className="label" htmlFor="nf">Format</label>
                <select id="nf" className="field" value={nm.format} onChange={upd(setNm)('format')}>
                  <option value="{n}">1</option><option value="Page {n}">Page 1</option><option value="Page {n} of {total}">Page 1 of 10</option><option value="{n} / {total}">1 / 10</option>
                </select></div>
              <div><label className="label" htmlFor="nfp">Start numbering on page</label><input id="nfp" type="number" min="1" max={doc.count} className="field" value={nm.first} onChange={upd(setNm)('first')} /><p className="mt-1 text-xs text-muted">Use 2 to leave a cover page without a number.</p></div>
              <div><label className="label" htmlFor="n1">First number</label><input id="n1" type="number" min="0" className="field" value={nm.start} onChange={upd(setNm)('start')} /></div>
              <div><label className="label" htmlFor="ns">Size: {nm.size} pt</label><input id="ns" type="range" min="8" max="20" className="w-full" value={nm.size} onChange={upd(setNm)('size')} /></div>
            </div>
          )}
        </fieldset>
        <Notice error={error} />
        <button className="btn btn-primary" disabled={busy} onClick={apply}>{busy ? 'Applying...' : 'Apply and preview'}</button>
      </div>
      <aside className="panel h-fit space-y-3 lg:sticky lg:top-4">
        <p className="text-sm font-medium">Result{result ? `, page ${result.page}` : ''}</p>
        {result ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={result.preview} alt="Page with the stamps applied" className="w-full rounded border border-line" />
            <button className="btn btn-primary w-full" onClick={() => downloadBytes(result.bytes, `${baseName(doc.name)}-stamped.pdf`)}>Download PDF</button>
          </>
        ) : <p className="text-sm text-muted">The preview is rendered from the real output, so what you see is what you download.</p>}
      </aside>
    </div>
  );
}
