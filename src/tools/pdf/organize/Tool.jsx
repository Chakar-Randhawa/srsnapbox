'use client';
import { useEffect, useState } from 'react';
import FileDrop from '@/components/FileDrop';
import { readFile, openPdf, openError, downloadBytes, baseName } from '@/lib/pdf/engine';
import { organize } from '@/lib/pdf/ops';
import { useThumbs } from '@/lib/hooks';
import { useTask, Notice } from '@/lib/ui';

let uid = 0;

export default function OrganizeTool() {
  const [doc, setDoc] = useState(null);
  const [pages, setPages] = useState([]);
  const [drag, setDrag] = useState(null);
  const { busy, error, run, setError } = useTask();
  const thumbs = useThumbs(doc?.pdf, 150);
  useEffect(() => () => doc?.pdf?.destroy(), [doc]);

  const load = (files) => run(async () => {
    const f = files[0];
    try {
      const bytes = await readFile(f);
      const pdf = await openPdf(bytes);
      setDoc({ name: f.name, bytes, pdf, count: pdf.numPages });
      setPages(Array.from({ length: pdf.numPages }, (_, i) => ({ key: ++uid, index: i, rotate: 0, removed: false })));
    } catch (e) { throw new Error(openError(e, f.name)); }
  });

  const patch = (key, p) => setPages((cur) => cur.map((x) => (x.key === key ? { ...x, ...p } : x)));
  const move = (from, to) => setPages((cur) => {
    if (from === null || to < 0 || to >= cur.length || from === to) return cur;
    const n = cur.slice(); const [x] = n.splice(from, 1); n.splice(to, 0, x); return n;
  });
  const addBlank = (pos) => setPages((cur) => { const n = cur.slice(); n.splice(pos + 1, 0, { key: ++uid, blank: true }); return n; });
  const rotateAll = (d) => setPages((cur) => cur.map((p) => (p.blank ? p : { ...p, rotate: (p.rotate + d + 360) % 360 })));
  const kept = pages.filter((p) => !p.removed);

  const save = () => run(async () => {
    if (!kept.some((p) => !p.blank)) throw new Error('Every page is removed. Restore at least one page.');
    const spec = kept.map((p) => (p.blank ? { blank: true } : { index: p.index, rotate: p.rotate }));
    downloadBytes(await organize(doc.bytes, spec), `${baseName(doc.name)}-organized.pdf`);
  });

  if (!doc) return (<div className="space-y-4"><FileDrop accept=".pdf,application/pdf" sample="pdf" title="Choose a PDF" onFiles={load} /><Notice error={error} /></div>);

  return (
    <div className="space-y-4">
      <div className="panel space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm"><span className="font-medium">{doc.name}</span> <span className="text-muted">({kept.length} pages in the result)</span></p>
          <div className="flex gap-2">
            <button className="btn btn-sm" onClick={() => { setDoc(null); setError(''); }}>Choose another file</button>
            <button className="btn btn-primary" disabled={busy} onClick={save}>{busy ? 'Saving...' : 'Save PDF'}</button>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="btn btn-sm" onClick={() => rotateAll(270)}>Rotate all left</button>
          <button className="btn btn-sm" onClick={() => rotateAll(90)}>Rotate all right</button>
          <button className="btn btn-sm" onClick={() => setPages((c) => [...c].reverse())}>Reverse order</button>
          <button className="btn btn-sm" onClick={() => setPages((c) => c.map((p) => (!p.blank && p.index % 2 === 1 ? { ...p, removed: true } : p)))}>Delete even pages</button>
          <button className="btn btn-sm" onClick={() => setPages((c) => c.map((p) => (!p.blank && p.index % 2 === 0 ? { ...p, removed: true } : p)))}>Delete odd pages</button>
          <button className="btn btn-sm" onClick={() => setPages((c) => c.map((p) => ({ ...p, removed: false })))}>Restore all</button>
        </div>
      </div>
      <Notice error={error} />
      <p className="text-sm text-muted">Drag pages to reorder, or use the arrows. Rot turns a page, Del removes it, and + adds a blank page after it.</p>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {pages.map((p, pos) => (
          <li key={p.key} draggable onDragStart={() => setDrag(pos)} onDragOver={(e) => e.preventDefault()}
              onDrop={() => { move(drag, pos); setDrag(null); }} className={`thumb ${p.removed ? 'opacity-40' : ''}`}>
            <div className="flex aspect-square w-full items-center justify-center overflow-hidden">
              {p.blank ? <span className="flex h-4/5 w-3/5 items-center justify-center rounded border border-dashed border-line bg-surface text-xs text-muted">Blank</span>
                : thumbs[p.index] ? /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={thumbs[p.index]} alt={`Original page ${p.index + 1}`} style={{ transform: `rotate(${p.rotate}deg)` }} className="max-h-full max-w-full transition-transform" />
                  : <span className="block h-full w-2/3 animate-pulse bg-mist" />}
            </div>
            <span className="mt-1 text-xs text-muted">{p.blank ? 'Blank page' : `Page ${p.index + 1}${p.rotate ? `, rotated ${p.rotate}°` : ''}`}</span>
            <div className="mt-2 grid w-full grid-cols-5 gap-1">
              <button className="btn btn-sm px-0" onClick={() => move(pos, pos - 1)} aria-label="Move earlier">&lt;</button>
              <button className="btn btn-sm px-0" onClick={() => move(pos, pos + 1)} aria-label="Move later">&gt;</button>
              <button className="btn btn-sm px-0" disabled={p.blank} onClick={() => patch(p.key, { rotate: (p.rotate + 90) % 360 })} aria-label="Rotate 90 degrees clockwise">Rot</button>
              {p.blank
                ? <button className="btn btn-sm px-0" onClick={() => setPages((c) => c.filter((x) => x.key !== p.key))} aria-label="Delete blank page">Del</button>
                : <button className="btn btn-sm px-0" onClick={() => patch(p.key, { removed: !p.removed })} aria-label={p.removed ? 'Restore page' : 'Remove page'}>{p.removed ? 'Undo' : 'Del'}</button>}
              <button className="btn btn-sm px-0" onClick={() => addBlank(pos)} aria-label="Insert a blank page after this one">+</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
