'use client';
import { useEffect, useRef, useState } from 'react';
import FileDrop from '@/components/FileDrop';
import { readFile, openPdf, openError, renderPage, canvasToBlob, blobBytes, downloadBytes, baseName } from '@/lib/pdf/engine';
import { assembleWithImages } from '@/lib/pdf/ops';
import { itemBox, buildMatcher } from '@/lib/pdf/geometry';
import { useTask, Notice } from '@/lib/ui';

const same = (a, b) => Math.abs(a.x - b.x) < 0.003 && Math.abs(a.y - b.y) < 0.003 && Math.abs(a.w - b.w) < 0.01;

export default function RedactTool() {
  const [doc, setDoc] = useState(null);
  const [page, setPage] = useState(1);
  const [preview, setPreview] = useState('');
  const [marks, setMarks] = useState({});
  const [draft, setDraft] = useState(null);
  const [find, setFind] = useState({ email: true, phone: false, longNumbers: false, words: '' });
  const [info, setInfo] = useState('');
  const [progress, setProgress] = useState('');
  const box = useRef(null);
  const start = useRef(null);
  const { busy, error, run, setError, cancel } = useTask();
  useEffect(() => () => doc?.pdf?.destroy(), [doc]);

  const load = (files) => run(async () => {
    const f = files[0];
    try { const bytes = await readFile(f); const pdf = await openPdf(bytes); setDoc({ name: f.name, bytes, pdf, count: pdf.numPages }); setMarks({}); setPage(1); setInfo(''); }
    catch (e) { throw new Error(openError(e, f.name)); }
  });

  useEffect(() => {
    if (!doc) return;
    let dead = false;
    setPreview('');
    (async () => {
      const p = await doc.pdf.getPage(page);
      const base = p.getViewport({ scale: 1 });
      const canvas = await renderPage(doc.pdf, page, { scale: Math.min(2, 900 / base.width) });
      if (!dead) setPreview(canvas.toDataURL('image/jpeg', 0.85));
    })().catch(() => {});
    return () => { dead = true; };
  }, [doc, page]);

  const frac = (e) => {
    const r = box.current.getBoundingClientRect();
    return { x: Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), y: Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)) };
  };
  const down = (e) => { e.currentTarget.setPointerCapture(e.pointerId); start.current = frac(e); setDraft({ x: start.current.x, y: start.current.y, w: 0, h: 0 }); };
  const move = (e) => {
    if (!start.current) return;
    const p = frac(e), s = start.current;
    setDraft({ x: Math.min(s.x, p.x), y: Math.min(s.y, p.y), w: Math.abs(p.x - s.x), h: Math.abs(p.y - s.y) });
  };
  const up = () => {
    if (draft && draft.w > 0.004 && draft.h > 0.004) setMarks((m) => ({ ...m, [page - 1]: [...(m[page - 1] || []), draft] }));
    start.current = null; setDraft(null);
  };

  const autoFind = () => run(async (ctl) => {
    const words = find.words.split(/[,\n]/).map((w) => w.trim()).filter(Boolean);
    if (!find.email && !find.phone && !find.longNumbers && !words.length) throw new Error('Choose what to look for: emails, phone numbers, long numbers, or type some words.');
    const match = buildMatcher({ ...find, words });
    const added = {}; let n = 0, textItems = 0;
    for (let i = 1; i <= doc.count; i++) {
      ctl.check();
      setProgress(`Searching page ${i} of ${doc.count}`);
      const pg = await doc.pdf.getPage(i);
      const vp = pg.getViewport({ scale: 1 });
      const tc = await pg.getTextContent();
      for (const it of tc.items) {
        if (!it.str || !it.str.trim()) continue;
        textItems++;
        if (!match(it.str)) continue;
        const b = itemBox(it, vp.transform, vp.width, vp.height);
        if (b.w <= 0 || b.h <= 0) continue;
        (added[i - 1] ||= []).push(b); n++;
      }
    }
    setProgress('');
    setMarks((cur) => {
      const next = { ...cur };
      for (const [k, list] of Object.entries(added)) {
        const have = next[k] || [];
        next[k] = [...have, ...list.filter((b) => !have.some((h) => same(h, b)))];
      }
      return next;
    });
    setInfo(!textItems ? 'This PDF has no readable text layer, as with scanned pages, so nothing could be searched. Draw boxes by hand instead.'
      : n ? `Marked ${n} match${n === 1 ? '' : 'es'} on ${Object.keys(added).length} page${Object.keys(added).length === 1 ? '' : 's'}. Each box covers the whole line fragment that contains a match. Review every page before downloading.`
      : 'No matches were found. Text that is split across lines can be missed, so also check the pages by eye.');
  });

  const here = marks[page - 1] || [];
  const markedPages = Object.keys(marks).filter((k) => marks[k].length);
  const total = markedPages.reduce((n, k) => n + marks[k].length, 0);

  const apply = () => run(async (ctl) => {
    if (!total) throw new Error('Mark at least one area first: draw a box, or use Find text.');
    const rep = {};
    for (const k of markedPages) {
      ctl.check();
      setProgress(`Redacting page ${+k + 1}`);
      const canvas = await renderPage(doc.pdf, +k + 1, { scale: 170 / 72 });
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#000';
      marks[k].forEach((r) => ctx.fillRect(Math.floor(r.x * canvas.width) - 1, Math.floor(r.y * canvas.height) - 1, Math.ceil(r.w * canvas.width) + 3, Math.ceil(r.h * canvas.height) + 3));
      rep[k] = { bytes: await blobBytes(await canvasToBlob(canvas, 'image/jpeg', 0.9)), type: 'jpg' };
      canvas.width = canvas.height = 0;
    }
    setProgress('');
    downloadBytes(await assembleWithImages(doc.bytes, rep), `${baseName(doc.name)}-redacted.pdf`);
  });

  if (!doc) return (<div className="space-y-4"><FileDrop accept=".pdf,application/pdf" sample="pdf" title="Choose a PDF" onFiles={load} /><Notice error={error} /></div>);

  return (
    <div className="space-y-4">
      <div className="panel space-y-3">
        <p className="text-sm font-medium">Find text automatically</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <label className="flex items-center gap-2"><input type="checkbox" checked={find.email} onChange={(e) => setFind({ ...find, email: e.target.checked })} /> Email addresses</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={find.phone} onChange={(e) => setFind({ ...find, phone: e.target.checked })} /> Phone numbers</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={find.longNumbers} onChange={(e) => setFind({ ...find, longNumbers: e.target.checked })} /> Long numbers (cards, IDs, accounts)</label>
        </div>
        <div className="flex flex-wrap items-end gap-2">
          <div className="min-w-[220px] flex-1"><label className="label" htmlFor="fw">Or these words or names, separated by commas</label><input id="fw" className="field" placeholder="Jane Doe, Acme Ltd" value={find.words} onChange={(e) => setFind({ ...find, words: e.target.value })} /></div>
          <button className="btn btn-primary" disabled={busy} onClick={autoFind}>{busy && progress ? 'Searching...' : 'Find and mark'}</button>
        </div>
        {info && <Notice tone="info">{info}</Notice>}
      </div>
      <div className="panel flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button className="btn btn-sm" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
          <span className="text-sm">Page {page} of {doc.count}</span>
          <button className="btn btn-sm" disabled={page >= doc.count} onClick={() => setPage(page + 1)}>Next</button>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="btn btn-sm" disabled={!here.length} onClick={() => setMarks((m) => ({ ...m, [page - 1]: here.slice(0, -1) }))}>Undo last box</button>
          <button className="btn btn-sm" disabled={!here.length} onClick={() => setMarks((m) => ({ ...m, [page - 1]: [] }))}>Clear this page</button>
          <button className="btn btn-sm" disabled={!total} onClick={() => setMarks({})}>Clear all</button>
          <button className="btn btn-sm" onClick={() => { setDoc(null); setError(''); }}>Choose another file</button>
        </div>
      </div>
      <p className="text-sm text-muted">Drag on the page to cover anything else you want removed. Pages with boxes are flattened into images, so the hidden text is truly gone.</p>
      <div className="mx-auto max-w-[900px]">
        {preview ? (
          <div ref={box} className="relative select-none overflow-hidden rounded border border-line" style={{ touchAction: 'none', cursor: 'crosshair' }}
               onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview} alt={`Page ${page}`} className="block w-full" draggable={false} />
            {[...here, ...(draft ? [draft] : [])].map((r, i) => (
              <div key={i} className="absolute bg-black" style={{ left: `${r.x * 100}%`, top: `${r.y * 100}%`, width: `${r.w * 100}%`, height: `${r.h * 100}%` }} />
            ))}
          </div>
        ) : <div className="aspect-[3/4] animate-pulse rounded bg-mist" />}
      </div>
      <Notice error={error} />
      {progress && <Notice tone="info">{progress}</Notice>}
      <div className="panel flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">{total} box{total === 1 ? '' : 'es'} on {markedPages.length} page{markedPages.length === 1 ? '' : 's'}</p>
        <button className="btn btn-primary" disabled={busy} onClick={apply}>{busy && !progress.startsWith('Searching') ? 'Redacting...' : 'Redact and download'}</button>
        {busy && <button type="button" className="btn ml-2" onClick={cancel}>Cancel</button>}
      </div>
    </div>
  );
}
