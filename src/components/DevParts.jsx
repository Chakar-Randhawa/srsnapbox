'use client';
import { useState } from 'react';
import { copyText } from '@/lib/image/browser';
import ToolIcon from './ToolIcon';

export function CopyButton({ text, label = 'Copy', className = '' }) {
  const [done, setDone] = useState(false);
  return (
    <button type="button" disabled={!text} className={`btn btn-sm ${className}`} onClick={async () => { if (await copyText(text)) { setDone(true); setTimeout(() => setDone(false), 1400); } }}>
      <ToolIcon name={done ? 'check' : 'upload'} className="h-3.5 w-3.5" style={done ? undefined : { transform: 'rotate(0deg)' }} />{done ? 'Copied' : label}
    </button>
  );
}

export function Stat({ label, value, sub }) {
  return (
    <div className="rounded-2xl border border-line bg-surface px-4 py-3">
      <p className="text-xs font-semibold text-muted">{label}</p>
      <p className="mt-1 break-words font-display text-2xl font-extrabold leading-tight">{value}</p>
      {sub && <p className="mt-0.5 text-xs text-muted">{sub}</p>}
    </div>
  );
}

export function downloadText(text, name, type = 'text/plain') {
  const blob = new Blob([text], { type: `${type};charset=utf-8` });
  import('@/lib/pdf/engine').then((m) => m.downloadBlob(blob, name));
}
