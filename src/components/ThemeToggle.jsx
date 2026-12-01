'use client';
import { useEffect, useState } from 'react';
import ToolIcon from './ToolIcon';

/** Light is the default. The choice is saved on this device only. */
export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.dataset.theme === 'dark'), []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? 'dark' : 'light';
    try { localStorage.setItem('snap-theme', next ? 'dark' : 'light'); } catch {}
  };
  return (
    <button type="button" onClick={toggle} aria-pressed={dark} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title={dark ? 'Light mode' : 'Dark mode'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-line text-ink transition hover:bg-mist">
      <ToolIcon name={dark ? 'sun' : 'moon'} className="h-5 w-5" />
    </button>
  );
}
