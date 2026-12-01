'use client';
import { useEffect, useState } from 'react';
import ToolCard from './ToolCard';
import { getFavs, getRecent } from '@/lib/prefs';

/** Favourites and recently used tools, kept on this device. Shows nothing until there is something to show. */
export default function YourTools({ tools }) {
  const [favs, setFavs] = useState([]);
  const [recent, setRecent] = useState([]);
  useEffect(() => {
    const load = () => { setFavs(getFavs()); setRecent(getRecent()); };
    load(); window.addEventListener('snap:prefs', load); window.addEventListener('storage', load);
    return () => { window.removeEventListener('snap:prefs', load); window.removeEventListener('storage', load); };
  }, []);
  const byHref = (h) => tools.find((t) => t.href === h);
  const f = favs.map(byHref).filter(Boolean);
  const r = recent.filter((h) => !favs.includes(h)).map(byHref).filter(Boolean).slice(0, 4);
  if (!f.length && !r.length) return null;
  return (
    <section className="wrap pt-16" aria-label="Your tools">
      {f.length > 0 && (<><h2 className="font-display text-2xl font-bold">Your favourites</h2><ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{f.map((t) => (<li key={t.href}><ToolCard tool={t} /></li>))}</ul></>)}
      {r.length > 0 && (<><h2 className={`font-display text-2xl font-bold ${f.length ? 'mt-10' : ''}`}>Recently used</h2><ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{r.map((t) => (<li key={t.href}><ToolCard tool={t} /></li>))}</ul></>)}
    </section>
  );
}
