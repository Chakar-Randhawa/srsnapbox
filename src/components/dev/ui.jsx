'use client';
import { useState } from 'react';
import { copyText } from '@/lib/image/browser';
import { downloadBlob } from '@/lib/pdf/engine';

export function CopyButton({ text, label = 'Copy', className = '' }) {
  const [done, setDone] = useState(false);
  return (
    <button type="button" disabled={!text} className={`btn btn-sm ${className}`}
            onClick={async () => { if (await copyText(text)) { setDone(true); setTimeout(() => setDone(false), 1400); } }}>{done ? 'Copied' : label}</button>
  );
}

export function Tabs({ items, value, onChange, label }) {
  return (
    <div role="tablist" aria-label={label} className="inline-flex flex-wrap gap-1 rounded-xl border border-line bg-mist p-1">
      {items.map(([k, l]) => (
        <button key={k} type="button" role="tab" aria-selected={value === k} onClick={() => onChange(k)}
                className={`rounded-lg px-3.5 py-1.5 text-sm font-semibold transition ${value === k ? 'bg-surface text-ink shadow-sm' : 'text-muted hover:text-ink'}`}>{l}</button>
      ))}
    </div>
  );
}

export const areaClass = 'field min-h-[220px] resize-y py-3 font-mono text-sm leading-relaxed';

export function Stat({ label, value, sub }) {
  return (<div className="rounded-xl border border-line bg-mist/60 p-3"><p className="text-xs font-semibold text-muted">{label}</p><p className="mt-0.5 font-display text-2xl font-bold leading-tight">{value}</p>{sub && <p className="text-xs text-muted">{sub}</p>}</div>);
}

export const downloadText = (text, name, type = 'text/plain') => downloadBlob(new Blob([text], { type: `${type};charset=utf-8` }), name);

export function OpenFile({ accept, onText, label = 'Open a file' }) {
  return (
    <label className="btn btn-sm cursor-pointer">
      {label}
      <input type="file" hidden accept={accept} onChange={async (e) => { const f = e.target.files[0]; e.target.value = ''; if (f) onText(await f.text(), f); }} />
    </label>
  );
}

export function Status({ ok, children }) {
  return (<p role="status" className={`flex items-start gap-2 rounded-xl border px-3 py-2 text-sm font-medium ${ok ? 'border-accent/30 bg-accent-soft text-ink' : 'border-danger/30 bg-danger/10 text-danger'}`}><span aria-hidden="true" className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${ok ? 'bg-accent' : 'bg-danger'}`} /><span>{children}</span></p>);
}
