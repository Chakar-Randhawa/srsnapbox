'use client';
import { useEffect, useMemo, useState } from 'react';
import { parseTimestampInput, formatInZone, relativeTime, dayOfYear, zonedToEpoch } from '@/lib/dev/pure';
import { CopyButton } from '@/components/DevParts';
import { Notice } from '@/lib/ui';

const FALLBACK = ['UTC', 'Asia/Karachi', 'Asia/Dubai', 'Asia/Kolkata', 'Asia/Singapore', 'Asia/Tokyo', 'Europe/London', 'Europe/Berlin', 'Europe/Istanbul', 'America/New_York', 'America/Chicago', 'America/Los_Angeles', 'Australia/Sydney'];

export default function TimestampTool() {
  const [now, setNow] = useState(null);
  const [input, setInput] = useState('');
  const [zone, setZone] = useState('UTC');
  const [local, setLocal] = useState('');
  const [zones, setZones] = useState(FALLBACK);
  const [mine, setMine] = useState('UTC');

  useEffect(() => {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
    setMine(tz); setZone(tz);
    try { const all = Intl.supportedValuesOf('timeZone'); setZones(all.includes('UTC') ? all : ['UTC', ...all]); } catch {}
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const parsed = useMemo(() => (input.trim() ? parseTimestampInput(input) : null), [input]);
  const ms = parsed && !parsed.error ? parsed.ms : null;
  const rows = ms === null ? [] : (() => {
    const z = formatInZone(ms, zone), l = formatInZone(ms, mine);
    return [
      ['Unix time, seconds', String(Math.floor(ms / 1000))], ['Unix time, milliseconds', String(ms)], ['ISO 8601 (UTC)', new Date(ms).toISOString()],
      [`Your time zone (${mine})`, `${l.text} ${l.zone}`], [`Chosen zone (${zone})`, `${z.text} ${z.zone}`],
      ['Relative', relativeTime(ms)], ['Day of the week', z.weekday], ['Day of the year', String(dayOfYear(ms))],
    ];
  })();
  const fromLocal = local ? zonedToEpoch(local, zone) : null;

  return (
    <div className="space-y-5">
      <div className="panel grid gap-4 sm:grid-cols-3" aria-live="off">
        <div><p className="label">Now, Unix seconds</p><p className="font-mono text-2xl font-bold" data-testid="now-s">{now ? Math.floor(now / 1000) : '...'}</p></div>
        <div><p className="label">Now, milliseconds</p><p className="font-mono text-2xl font-bold">{now ?? '...'}</p></div>
        <div className="flex items-end gap-2">{now && <><CopyButton text={String(Math.floor(now / 1000))} label="Copy seconds" /><CopyButton text={new Date(now).toISOString()} label="Copy ISO" /></>}</div>
      </div>
      <div className="grid gap-4 lg:grid-cols-[1fr_260px]">
        <div><label className="label" htmlFor="ts">Unix timestamp or a date</label>
          <div className="flex gap-2"><input id="ts" className="field font-mono" spellCheck={false} value={input} onChange={(e) => setInput(e.target.value)} placeholder="1700000000  or  2024-05-01T10:30:00Z" /><button className="btn" onClick={() => now && setInput(String(Math.floor(now / 1000)))}>Use now</button></div></div>
        <div><label className="label" htmlFor="tz">Time zone</label><select id="tz" className="field" value={zone} onChange={(e) => setZone(e.target.value)}>{zones.map((z) => <option key={z} value={z}>{z}</option>)}</select></div>
      </div>
      {parsed?.error && <Notice error={parsed.error} />}
      {rows.length > 0 && (
        <div className="panel"><p className="mb-3 text-sm text-muted">Read as <span className="font-semibold text-ink">{parsed.unit}</span>.</p>
          <dl className="divide-y divide-line">{rows.map(([k, v]) => (<div key={k} className="flex flex-wrap items-center justify-between gap-2 py-2.5"><dt className="text-sm text-muted">{k}</dt><dd className="flex items-center gap-2"><span className="font-mono text-sm" data-testid={`ts-${k}`}>{v}</span><CopyButton text={v} /></dd></div>))}</dl></div>
      )}
      <div className="panel space-y-3"><h2 className="font-display text-lg font-bold">Date and time to Unix timestamp</h2>
        <div className="flex flex-wrap items-end gap-3"><div><label className="label" htmlFor="dt">Date and time in {zone}</label><input id="dt" type="datetime-local" step="1" className="field w-auto" value={local} onChange={(e) => setLocal(e.target.value)} /></div></div>
        {fromLocal !== null && Number.isFinite(fromLocal) && (<div className="flex flex-wrap items-center gap-3 text-sm"><span className="font-mono text-lg font-bold" data-testid="from-local">{Math.floor(fromLocal / 1000)}</span><CopyButton text={String(Math.floor(fromLocal / 1000))} label="Copy seconds" /><span className="text-muted">{fromLocal} ms, {new Date(fromLocal).toISOString()}</span></div>)}</div>
      <p className="text-xs text-muted">Numbers are read as seconds, milliseconds, microseconds or nanoseconds by their size. Unix time counts from 1 January 1970 in UTC and ignores leap seconds.</p>
    </div>
  );
}
