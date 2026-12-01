'use client';
import { useRef, useState } from 'react';
import { toast } from './notify';

export class Cancelled extends Error { constructor() { super('Cancelled'); this.name = 'Cancelled'; } }

/** Runs an async job with busy and error state. The job receives { check() } and can be stopped with cancel(). */
export function useTask() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const flag = useRef(false);
  const run = async (fn) => {
    flag.current = false;
    setBusy(true);
    setError('');
    const ctl = { check() { if (flag.current) throw new Cancelled(); } };
    try { await fn(ctl); }
    catch (e) {
      if (e?.name === 'Cancelled') toast('Cancelled');
      else { console.error(e); setError(e?.message || 'Something went wrong. Please try again.'); }
    } finally { setBusy(false); }
  };
  const cancel = () => { flag.current = true; };
  return { busy, error, run, setError, cancel };
}

export function Notice({ error, children, tone = 'error' }) {
  const text = error || children;
  if (!text) return null;
  return (
    <p role={tone === 'error' ? 'alert' : 'status'}
       className={`rounded-md border px-3 py-2 text-sm ${tone === 'error' ? 'border-danger/30 bg-danger/10 text-danger' : 'border-line bg-mist text-muted'}`}>
      {text}
    </p>
  );
}

export function Spinner({ label }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-muted" role="status">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-line border-t-accent" aria-hidden="true" />
      {label}
    </span>
  );
}
