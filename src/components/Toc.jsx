'use client';
import { useEffect, useState } from 'react';

export default function Toc({ items }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean);
    if (!els.length || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver((entries) => {
      const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (vis[0]) setActive(vis[0].target.id);
    }, { rootMargin: '-90px 0px -65% 0px' });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);
  return (
    <nav aria-label="On this page" className="sticky top-24">
      <p className="mb-3 text-xs font-bold uppercase tracking-wider text-muted">On this page</p>
      <ul className="space-y-1 border-l border-line">
        {items.map((i) => (
          <li key={i.id}><a href={`#${i.id}`} className={`-ml-px block border-l-2 py-1.5 pl-4 text-sm transition-colors ${active === i.id ? 'border-accent font-semibold text-accent-dark' : 'border-transparent text-muted hover:text-ink'}`}>{i.h}</a></li>
        ))}
      </ul>
    </nav>
  );
}
