'use client';
import { useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { searchTools } from '@/lib/search';
import ToolIcon from './ToolIcon';

export default function HeroSearch({ tools }) {
  const [q, setQ] = useState('');
  const [focus, setFocus] = useState(false);
  const [i, setI] = useState(0);
  const router = useRouter();
  const box = useRef(null);
  const results = useMemo(() => (q.trim() ? searchTools(tools, q, 6) : []), [tools, q]);
  const showList = focus && q.trim().length > 0;
  const go = (t) => { if (t) router.push(t.href); };

  return (
    <div ref={box} className="relative" onBlur={(e) => { if (!box.current.contains(e.relatedTarget)) setFocus(false); }}>
      <div className="flex items-center gap-3 rounded-2xl border-2 border-ink/10 bg-surface px-4 shadow-card transition focus-within:border-brand">
        <ToolIcon name="search" className="h-5 w-5 shrink-0 text-muted" />
        <input value={q} onFocus={() => setFocus(true)} onChange={(e) => { setQ(e.target.value); setI(0); }} aria-label="Search all tools"
               placeholder="Search tools: merge, compress, QR..." role="combobox" aria-expanded={showList} aria-controls="hero-list"
               onKeyDown={(e) => {
                 if (e.key === 'ArrowDown') { e.preventDefault(); setI((n) => Math.min(n + 1, results.length - 1)); }
                 else if (e.key === 'ArrowUp') { e.preventDefault(); setI((n) => Math.max(n - 1, 0)); }
                 else if (e.key === 'Enter') go(results[i]);
                 else if (e.key === 'Escape') setFocus(false);
               }}
               className="h-14 w-full bg-transparent text-base outline-none placeholder:text-muted/70" />
      </div>
      {showList && (
        <ul id="hero-list" role="listbox" className="absolute left-0 right-0 top-full z-20 mt-2 animate-pop overflow-hidden rounded-2xl border border-line bg-surface p-2 shadow-lift">
          {results.map((t, n) => (
            <li key={t.href} role="option" aria-selected={n === i}>
              <button type="button" onMouseEnter={() => setI(n)} onClick={() => go(t)} className={`theme-${t.category} flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left ${n === i ? 'bg-accent-soft' : ''}`}>
                <span className="tile h-9 w-9"><ToolIcon name={t.icon} className="h-5 w-5" /></span>
                <span className="min-w-0"><span className="block text-sm font-semibold">{t.title}</span><span className="block truncate text-xs text-muted">{t.short}</span></span>
              </button>
            </li>
          ))}
          {!results.length && <li className="px-3 py-6 text-center text-sm text-muted">No tool matches that. Try a shorter word.</li>}
        </ul>
      )}
    </div>
  );
}
