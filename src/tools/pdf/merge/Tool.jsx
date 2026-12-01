'use client';
import { useState } from 'react';
import FileDrop from '@/components/FileDrop';
import { readFile, openPdf, openError, thumbnail, downloadBytes, formatBytes } from '@/lib/pdf/engine';
import { mergeDocs, parseRanges } from '@/lib/pdf/ops';
import { useTask, Notice, Spinner } from '@/lib/ui';

let uid = 0;

export default function MergeTool() {
  const [items, setItems] = useState([]);
  const [dragId, setDragId] = useState(null);
  const { busy, error, run, setError } = useTask();

  const add = (files) => run(async () => {
    const added = []; const problems = [];
    for (const f of files) {
      try {
        const bytes = await readFile(f);
        const pdf = await openPdf(bytes);
        added.push({ id: ++uid, name: f.name, size: f.size, bytes, pageCount: pdf.numPages, thumb: await thumbnail(pdf, 1, 120), range: '' });
        pdf.destroy();
      } catch (e) { problems.push(openError(e, f.name)); }
    }
    setItems((cur) => [...cur, ...added]);
    if (problems.length) throw new Error(problems.join(' '));
  });

  const move = (id, to) => setItems((cur) => {
    const from = cur.findIndex((i) => i.id === id);
    if (from < 0 || to < 0 || to >= cur.length) return cur;
    const next = cur.slice(); const [it] = next.splice(from, 1); next.splice(to, 0, it); return next;
  });
  const patch = (id, p) => setItems((cur) => cur.map((i) => (i.id === id ? { ...i, ...p } : i)));

  const merge = () => run(async () => {
    const specs = items.map((it) => {
      try { return { bytes: it.bytes, indexes: it.range.trim() ? parseRanges(it.range, it.pageCount) : undefined }; }
      catch (e) { throw new Error(`${it.name}: ${e.message}`); }
    });
    downloadBytes(await mergeDocs(specs), 'merged.pdf');
  });

  const reverse = () => setItems((c) => [...c].reverse());
  const sortName = () => setItems((c) => [...c].sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true })));
  const totalSize = items.reduce((n, it) => n + it.size, 0);
  const total = items.reduce((n, it) => {
    try { return n + (it.range.trim() ? parseRanges(it.range, it.pageCount).length : it.pageCount); } catch { return n; }
  }, 0);

  return (
    <div className="space-y-4">
      <FileDrop accept=".pdf,application/pdf" sample="pdf" multiple title="Choose PDF files" hint="Add as many files as you need. They are combined in the order shown below." onFiles={add} />
      {busy && !items.length && <Spinner label="Reading files" />}
      <Notice error={error} />
      {items.length > 0 && (
        <div className="panel space-y-3">
          <ul className="space-y-2">
            {items.map((it, i) => (
              <li key={it.id} draggable onDragStart={() => setDragId(it.id)} onDragOver={(e) => e.preventDefault()}
                  onDrop={() => { move(dragId, i); setDragId(null); }}
                  className="flex flex-wrap items-center gap-3 rounded-md border border-line p-2 sm:flex-nowrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.thumb} alt="" className="h-16 w-12 shrink-0 rounded border border-line object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{it.name}</p>
                  <p className="text-xs text-muted">{it.pageCount} pages, {formatBytes(it.size)}</p>
                </div>
                <div className="w-full sm:w-44">
                  <label className="label" htmlFor={`r${it.id}`}>Pages to use (optional)</label>
                  <input id={`r${it.id}`} className="field min-h-[36px]" placeholder={`1-${it.pageCount}`} value={it.range} onChange={(e) => patch(it.id, { range: e.target.value })} />
                </div>
                <div className="flex gap-1">
                  <button className="btn btn-sm" onClick={() => move(it.id, i - 1)} disabled={i === 0} aria-label={`Move ${it.name} up`}>Up</button>
                  <button className="btn btn-sm" onClick={() => move(it.id, i + 1)} disabled={i === items.length - 1} aria-label={`Move ${it.name} down`}>Down</button>
                  <button className="btn btn-sm" onClick={() => setItems((c) => c.filter((x) => x.id !== it.id))} aria-label={`Remove ${it.name}`}>Remove</button>
                </div>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted">{items.length} files, {total} pages in the result (inputs total {formatBytes(totalSize)})</p>
            <div className="flex gap-2">
              <button className="btn" onClick={sortName}>Sort A to Z</button>
              <button className="btn" onClick={reverse}>Reverse</button>
              <button className="btn" onClick={() => { setItems([]); setError(''); }}>Clear all</button>
              <button className="btn btn-primary" disabled={busy || items.length < 2} onClick={merge}>
                {busy ? 'Merging...' : 'Merge and download'}
              </button>
            </div>
          </div>
          {items.length < 2 && <p className="text-xs text-muted">Add at least two files to merge.</p>}
        </div>
      )}
    </div>
  );
}
