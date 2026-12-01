'use client';
import { useEffect, useState } from 'react';
import ToolIcon from './ToolIcon';

/** Drag, or use the arrow keys, to compare the original with the result. */
export default function CompareSlider({ before, after, onClose, title = 'Compare' }) {
  const [pos, setPos] = useState(50);
  useEffect(() => {
    const key = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', key);
    const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = prev; };
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-navy/70 p-4 animate-fade-in" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label={title} className="w-full max-w-4xl animate-pop rounded-3xl bg-surface p-4 shadow-lift sm:p-5">
        <div className="mb-3 flex items-center justify-between"><p className="font-display text-lg font-bold">{title}</p><button type="button" onClick={onClose} aria-label="Close" className="flex h-9 w-9 items-center justify-center rounded-xl border border-line hover:bg-mist"><ToolIcon name="close" className="h-5 w-5" /></button></div>
        <div className="relative select-none overflow-hidden rounded-2xl border border-line bg-mist">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={before} alt="Original" className="block max-h-[70vh] w-full object-contain" draggable={false} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={after} alt="Result" className="absolute inset-0 h-full w-full object-contain" style={{ clipPath: `inset(0 0 0 ${pos}%)` }} draggable={false} />
          <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_0_1px_rgba(0,0,0,.25)]" style={{ left: `${pos}%` }}>
            <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xs font-bold text-[#0B1220] shadow-lift">&harr;</span>
          </div>
          <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-navy/70 px-3 py-1 text-xs font-semibold text-white">Original</span>
          <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-navy/70 px-3 py-1 text-xs font-semibold text-white">Result</span>
          <input type="range" min="0" max="100" value={pos} onChange={(e) => setPos(+e.target.value)} aria-label="Comparison position" className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
        </div>
      </div>
    </div>
  );
}
