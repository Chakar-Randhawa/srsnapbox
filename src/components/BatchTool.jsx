'use client';
import { useEffect, useRef, useState } from 'react';
import FileDrop from '@/components/FileDrop';
import CompareSlider from '@/components/CompareSlider';
import { loadBitmap, saveResults } from '@/lib/image/browser';
import { downloadBlob, formatBytes } from '@/lib/pdf/engine';
import { useTask, Notice } from '@/lib/ui';

let uid = 0;

/** Shared shell for tools that turn many images into many images. `process(file, bitmap)` returns { blob, name, w, h }. */
export default function BatchTool({ options, process, actionLabel = 'Process', zipName = 'images.zip', hint }) {
  const [items, setItems] = useState([]);
  const [progress, setProgress] = useState('');
  const { busy, error, run, setError, cancel } = useTask();
  const [compare, setCompare] = useState(null);
  const urls = useRef(new Set());
  const mk = (blob) => { const u = URL.createObjectURL(blob); urls.current.add(u); return u; };
  useEffect(() => () => urls.current.forEach(URL.revokeObjectURL), []);

  const add = (files) => setItems((c) => [...c, ...files.map((file) => ({ id: ++uid, file, url: mk(file) }))]);
  const remove = (id) => setItems((c) => c.filter((x) => x.id !== id));

  const start = () => run(async (ctl) => {
    const next = [];
    for (let i = 0; i < items.length; i++) {
      ctl.check();
      const it = items[i];
      setProgress(`Processing ${i + 1} of ${items.length}: ${it.file.name}`);
      const bmp = await loadBitmap(it.file);
      try {
        const r = await process(it.file, bmp);
        next.push({ ...it, result: { ...r, size: r.blob.size, url: mk(r.blob) } });
      } finally { bmp.close?.(); }
    }
    setItems(next);
    setProgress('');
  });

  const done = items.filter((i) => i.result);
  const totalIn = done.reduce((n, i) => n + i.file.size, 0), totalOut = done.reduce((n, i) => n + i.result.size, 0);

  return (
    <div className="space-y-4">
      <FileDrop accept="image/*" sample="image" multiple title="Choose images" hint={hint || 'JPG, PNG, WebP and other formats your browser can open.'} onFiles={add} />
      {items.length > 0 && (
        <>
          <div className="panel space-y-4">{options}</div>
          <ul className="space-y-2">
            {items.map((it) => (
              <li key={it.id} className="flex flex-wrap items-center gap-3 rounded-md border border-line p-2 sm:flex-nowrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.result?.url || it.url} alt="" className="h-14 w-14 shrink-0 rounded border border-line object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{it.file.name}</p>
                  <p className="text-xs text-muted">
                    {formatBytes(it.file.size)}
                    {it.result && <> to <span className="font-medium text-ink">{formatBytes(it.result.size)}</span>{it.result.w ? `, ${it.result.w} x ${it.result.h} px` : ''}
                      {it.result.size < it.file.size ? ` (${Math.round((1 - it.result.size / it.file.size) * 100)}% smaller)` : it.result.size > it.file.size ? ` (${Math.round((it.result.size / it.file.size - 1) * 100)}% larger)` : ''}</>}
                  </p>
                  {it.result?.note && <p className="text-xs text-danger">{it.result.note}</p>}
                </div>
                <div className="flex gap-1">
                  {it.result && <button className="btn btn-sm" onClick={() => setCompare({ before: it.url, after: it.result.url, name: it.file.name })}>Compare</button>}
                  {it.result && <button className="btn btn-sm" onClick={() => downloadBlob(it.result.blob, it.result.name)}>Download</button>}
                  <button className="btn btn-sm" onClick={() => remove(it.id)} aria-label={`Remove ${it.file.name}`}>Remove</button>
                </div>
              </li>
            ))}
          </ul>
          <Notice error={error} />
          {progress && <Notice tone="info">{progress}</Notice>}
          {done.length > 1 && <p className="text-sm text-muted">Total: {formatBytes(totalIn)} to {formatBytes(totalOut)}</p>}
          <div className="flex flex-wrap gap-2">
            <button className="btn" onClick={() => { setItems([]); setError(''); }}>Clear all</button>
            <button className="btn btn-primary" disabled={busy} onClick={start}>{busy ? 'Working...' : `${actionLabel} (${items.length})`}</button>
            {busy && <button type="button" className="btn ml-2" onClick={cancel}>Cancel</button>}
            {done.length > 0 && <button className="btn" onClick={() => saveResults(done.map((i) => i.result), zipName)}>{done.length > 1 ? 'Download all as ZIP' : 'Download'}</button>}
          </div>
        </>
      )}
      {!items.length && <Notice error={error} />}
      {compare && <CompareSlider before={compare.before} after={compare.after} title={`Compare: ${compare.name}`} onClose={() => setCompare(null)} />}
    </div>
  );
}
