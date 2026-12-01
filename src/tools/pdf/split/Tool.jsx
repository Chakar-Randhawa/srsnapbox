'use client';
import { useEffect, useState } from 'react';
import FileDrop from '@/components/FileDrop';
import { readFile, openPdf, openError, downloadBytes, zipAndDownload, baseName } from '@/lib/pdf/engine';
import { extractPages, splitGroups, parseRanges } from '@/lib/pdf/ops';
import { useThumbs } from '@/lib/hooks';
import { useTask, Notice } from '@/lib/ui';

export default function SplitTool() {
  const [doc, setDoc] = useState(null);
  const [selected, setSelected] = useState(new Set());
  const [mode, setMode] = useState('selected');
  const [ranges, setRanges] = useState('');
  const [every, setEvery] = useState(2);
  const { busy, error, run, setError } = useTask();
  const thumbs = useThumbs(doc?.pdf, 140);
  useEffect(() => () => doc?.pdf?.destroy(), [doc]);

  const load = (files) => run(async () => {
    const f = files[0];
    try {
      const bytes = await readFile(f);
      const pdf = await openPdf(bytes);
      setDoc({ name: f.name, bytes, pdf, count: pdf.numPages });
      setSelected(new Set()); setRanges(''); setMode('selected');
    } catch (e) { throw new Error(openError(e, f.name)); }
  });

  const toggle = (i) => setSelected((s) => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n; });

  const split = () => run(async () => {
    const base = baseName(doc.name);
    const all = [...Array(doc.count).keys()];
    if (mode === 'remove') {
      if (!selected.size) throw new Error('Click the pages you want to delete. Selected pages are highlighted.');
      const keep = all.filter((i) => !selected.has(i));
      if (!keep.length) throw new Error('That would delete every page. Leave at least one page unselected.');
      downloadBytes(await extractPages(doc.bytes, keep), `${base}-trimmed.pdf`);
      return;
    }
    if (mode === 'selected') {
      if (!selected.size) throw new Error('Click the pages you want to keep. Selected pages are highlighted.');
      downloadBytes(await extractPages(doc.bytes, [...selected].sort((a, b) => a - b)), `${base}-selected.pdf`);
      return;
    }
    let groups;
    if (mode === 'ranges') {
      const parts = ranges.split(',').map((s) => s.trim()).filter(Boolean);
      if (!parts.length) throw new Error('Enter ranges separated by commas, for example 1-3, 4-6, 9.');
      groups = parts.map((p) => parseRanges(p, doc.count));
    } else if (mode === 'every') {
      const n = Math.max(1, Math.floor(+every || 1));
      groups = []; for (let i = 0; i < doc.count; i += n) groups.push(all.slice(i, i + n));
    } else groups = all.map((i) => [i]);
    if (groups.length > 300) throw new Error('This would create more than 300 files. Choose a larger group size.');
    const files = await splitGroups(doc.bytes, groups);
    if (files.length === 1) { downloadBytes(files[0], `${base}-part1.pdf`); return; }
    await zipAndDownload(files.map((data, i) => ({ name: `${base}-part${i + 1}.pdf`, data })), `${base}-split.zip`);
  });

  const picking = mode === 'selected' || mode === 'remove';
  if (!doc) return (<div className="space-y-4"><FileDrop accept=".pdf,application/pdf" sample="pdf" title="Choose a PDF" onFiles={load} /><Notice error={error} /></div>);

  return (
    <div className="space-y-4">
      <div className="panel space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm"><span className="font-medium">{doc.name}</span> <span className="text-muted">({doc.count} pages)</span></p>
          <button className="btn btn-sm" onClick={() => { setDoc(null); setError(''); }}>Choose another file</button>
        </div>
        <div className="grid gap-3 sm:grid-cols-[1fr_1fr]">
          <div>
            <label className="label" htmlFor="mode">How to split</label>
            <select id="mode" className="field" value={mode} onChange={(e) => setMode(e.target.value)}>
              <option value="selected">Keep the pages I select (one file)</option>
              <option value="remove">Delete the pages I select (keep the rest)</option>
              <option value="ranges">Custom ranges (one file per range)</option>
              <option value="every">Every N pages</option>
              <option value="each">Every page as its own file</option>
            </select>
          </div>
          {mode === 'ranges' && (
            <div><label className="label" htmlFor="rg">Ranges</label><input id="rg" className="field" placeholder="1-3, 4-6, 9" value={ranges} onChange={(e) => setRanges(e.target.value)} /></div>
          )}
          {mode === 'every' && (
            <div><label className="label" htmlFor="ev">Pages per file</label><input id="ev" type="number" min="1" className="field" value={every} onChange={(e) => setEvery(e.target.value)} /></div>
          )}
        </div>
        {picking && (
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
            <span>{selected.size} selected</span>
            <button className="btn btn-sm" onClick={() => setSelected(new Set([...Array(doc.count).keys()]))}>Select all</button>
            <button className="btn btn-sm" onClick={() => setSelected(new Set())}>Clear</button>
          </div>
        )}
        <Notice error={error} />
        <button className="btn btn-primary" disabled={busy} onClick={split}>{busy ? 'Working...' : 'Split and download'}</button>
      </div>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
        {Array.from({ length: doc.count }, (_, i) => (
          <button key={i} type="button" onClick={() => picking && toggle(i)} aria-pressed={selected.has(i)}
                  className={`thumb ${selected.has(i) ? 'thumb-on' : ''} ${!picking ? 'cursor-default' : ''}`}>
            {thumbs[i] ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={thumbs[i]} alt={`Page ${i + 1}`} className="w-full rounded-sm" /> : <span className="block aspect-[3/4] w-full animate-pulse rounded-sm bg-mist" />}
            <span className="mt-1 text-xs text-muted">{i + 1}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
