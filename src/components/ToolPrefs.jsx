'use client';
import { useEffect, useState } from 'react';
import ToolIcon from './ToolIcon';
import { getFavs, pushRecent, toggleFav } from '@/lib/prefs';

/** Remembers that this tool was used and lets people star it. */
export default function ToolPrefs({ href }) {
  const [fav, setFav] = useState(false);
  useEffect(() => {
    pushRecent(href);
    const load = () => setFav(getFavs().includes(href));
    load(); window.addEventListener('snap:prefs', load);
    return () => window.removeEventListener('snap:prefs', load);
  }, [href]);
  return (
    <button type="button" onClick={() => toggleFav(href)} aria-pressed={fav} className="flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 text-xs font-semibold text-ink/80 shadow-sm transition hover:text-ink">
      <ToolIcon name="star" className={`h-3.5 w-3.5 ${fav ? 'fill-sun text-sun' : 'text-accent'}`} />{fav ? 'Saved to favourites' : 'Save to favourites'}
    </button>
  );
}
