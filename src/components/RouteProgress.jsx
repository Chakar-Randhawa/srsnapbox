'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

/** A thin bar at the top of the page that shows while a new page is loading. */
export default function RouteProgress() {
  const pathname = usePathname();
  const [phase, setPhase] = useState('idle'); // idle | loading | done
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest?.('a');
      if (!a || a.target || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      let u; try { u = new URL(a.href, location.href); } catch { return; }
      if (u.origin !== location.origin || u.pathname === location.pathname) return;
      setPhase('loading');
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);
  useEffect(() => {
    setPhase((p) => (p === 'loading' ? 'done' : 'idle'));
    const t = setTimeout(() => setPhase('idle'), 450);
    return () => clearTimeout(t);
  }, [pathname]);
  const width = phase === 'loading' ? '82%' : phase === 'done' ? '100%' : '0%';
  return (
    <div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[80] h-[3px] bg-brand"
         style={{ width, opacity: phase === 'idle' ? 0 : 1, transition: phase === 'loading' ? 'width 6s cubic-bezier(.1,.6,.2,1)' : 'width .25s ease, opacity .35s ease .15s' }} />
  );
}
