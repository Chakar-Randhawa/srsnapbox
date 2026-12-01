'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { searchTools } from '@/lib/search';
import ToolIcon from './ToolIcon';

const label = { 'pdf-tools': 'PDF', 'image-tools': 'Image', 'dev-tools': 'Dev' };

/** Ctrl+K / Cmd+K search palette. */
export default function CommandSearch({ open, onClose, tools }) {
  const [q, setQ] = useState('');
  const [i, setI] = useState(0);
  const input = useRef(null);
  const router = useRouter();
  const results = useMemo(() => searchTools(tools, q, 8), [tools, q]);

  useEffect(() => {
    if (!open) return;
    setQ(''); setI(0);
    const t = setTimeout(() => input.current?.focus(), 30);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { clearTimeout(t); document.body.style.overflow = prev; };
  }, [open]);
  useEffect(() => setI(0), [q]);
  if (!open) return null;

  const go = (t) => { onClose(); router.push(t.href); };
  const key = (e) => {
    if (e.key === 'Escape') onClose();
    else if (e.key === 'ArrowDown') { e.preventDefault(); setI((n) => (results.length ? (n + 1) % results.length : 0)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setI((n) => (results.length ? (n - 1 + results.length) % results.length : 0)); }
    else if (e.key === 'Enter' && results[i]) go(results[i]);
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center bg-navy/55 px-4 pt-[12vh] animate-fade-in" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label="Search tools" onKeyDown={key} className="w-full max-w-xl animate-pop overflow-hidden rounded-2xl bg-surface shadow-lift">
        <div className="flex items-center gap-3 border-b border-line px-4">
          <ToolIcon name="search" className="h-5 w-5 text-muted" />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search tools: merge, compress, QR code..." aria-label="Search tools"
                 role="combobox" aria-expanded="true" aria-controls="cmd-list" className="h-14 w-full bg-transparent text-base outline-none placeholder:text-muted/70" />
          <kbd className="hidden rounded-md border border-line px-1.5 py-0.5 text-xs text-muted sm:block">Esc</kbd>
        </div>
        <ul id="cmd-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
          {!q && <li className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wide text-muted">Popular tools</li>}
          {results.map((t, n) => (
            <li key={t.href} role="option" aria-selected={n === i}>
              <button type="button" onMouseEnter={() => setI(n)} onClick={() => go(t)}
                      className={`theme-${t.category} flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left ${n === i ? 'bg-accent-soft' : ''}`}>
                <span className="tile h-9 w-9"><ToolIcon name={t.icon} className="h-5 w-5" /></span>
                <span className="min-w-0 flex-1"><span className="block text-sm font-semibold">{t.title}</span><span className="block truncate text-xs text-muted">{t.short}</span></span>
                <span className="rounded-md bg-mist px-2 py-0.5 text-xs text-muted">{label[t.category]}</span>
              </button>
            </li>
          ))}
          {!results.length && <li className="px-3 py-8 text-center text-sm text-muted">No tool matches &quot;{q}&quot;. Try a shorter word, such as merge or image.</li>}
        </ul>
      </div>
    </div>
  );
}
