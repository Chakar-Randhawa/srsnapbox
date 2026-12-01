'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { runRegex } from '@/lib/dev/regexWorker';
import { usePersist } from '@/lib/usePersist';
import { CopyButton } from '@/components/DevParts';
import { Notice } from '@/lib/ui';

const FLAGS = [['g', 'global'], ['i', 'ignore case'], ['m', 'multiline'], ['s', 'dot matches newline'], ['u', 'unicode'], ['y', 'sticky']];
const PRESETS = [
  ['Email address', String.raw`[\w.+-]+@[\w-]+\.[\w.-]+`], ['Web address (URL)', String.raw`https?:\/\/[^\s/$.?#].[^\s]*`], ['Phone number', String.raw`\+?\d[\d\s().-]{7,}\d`],
  ['Date (YYYY-MM-DD)', String.raw`\b\d{4}-\d{2}-\d{2}\b`], ['IPv4 address', String.raw`\b(?:\d{1,3}\.){3}\d{1,3}\b`], ['Hex colour', String.raw`#(?:[0-9a-fA-F]{3}){1,2}\b`], ['Whole word', String.raw`\bword\b`],
];

function Highlight({ text, matches }) {
  const parts = []; let at = 0;
  matches.forEach((m, i) => { if (m.index < at) return; if (m.index > at) parts.push(<span key={`t${i}`}>{text.slice(at, m.index)}</span>); if (m.text.length) parts.push(<mark key={`m${i}`} className="rounded bg-sun/60 px-0.5 text-[#0B1220]">{m.text}</mark>); at = m.index + m.text.length; });
  parts.push(<span key="end">{text.slice(at)}</span>);
  return <pre className="max-h-[260px] overflow-auto whitespace-pre-wrap break-words rounded-xl border border-line bg-surface p-3 font-mono text-[13px]" data-testid="highlight">{parts}</pre>;
}

export default function RegexTool() {
  const [pattern, setPattern] = useState('');
  const [flags, setFlags] = usePersist('regex.flags', 'g');
  const [text, setText] = useState('');
  const [replacement, setReplacement] = useState('');
  const [res, setRes] = useState(null);
  const [busy, setBusy] = useState(false);
  const seq = useRef(0);

  useEffect(() => {
    if (!pattern) { setRes(null); return; }
    const id = ++seq.current; setBusy(true);
    const t = setTimeout(async () => {
      const r = await runRegex({ pattern, flags, text, max: 1000, replacement: replacement || undefined });
      if (id === seq.current) { setRes(r); setBusy(false); }
    }, 200);
    return () => clearTimeout(t);
  }, [pattern, flags, text, replacement]);

  const toggle = (f) => setFlags(flags.includes(f) ? flags.replace(f, '') : flags + f);
  const matches = useMemo(() => res?.matches || [], [res]);

  return (
    <div className="space-y-4">
      <div className="panel space-y-3">
        <div className="flex flex-wrap items-end gap-3">
          <div className="min-w-[240px] flex-1"><label className="label" htmlFor="pat">Regular expression</label>
            <div className="flex items-center rounded-xl border border-line bg-surface focus-within:border-accent"><span className="pl-3 font-mono text-muted">/</span><input id="pat" className="h-11 w-full bg-transparent px-1 font-mono text-sm outline-none" spellCheck={false} autoComplete="off" value={pattern} onChange={(e) => setPattern(e.target.value)} placeholder="(\d+)-(\w+)" /><span className="pr-3 font-mono text-muted">/{flags}</span></div></div>
          <div><label className="label" htmlFor="pre">Examples</label><select id="pre" className="field min-h-[44px] w-48" value="" onChange={(e) => { if (e.target.value) setPattern(e.target.value); }}><option value="">Choose a pattern...</option>{PRESETS.map(([n, p]) => <option key={n} value={p}>{n}</option>)}</select></div>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">{FLAGS.map(([f, l]) => <label key={f} className="flex items-center gap-1.5"><input type="checkbox" checked={flags.includes(f)} onChange={() => toggle(f)} /><code className="font-mono">{f}</code><span className="text-muted">{l}</span></label>)}</div>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div><label className="label" htmlFor="rt">Test text</label><textarea id="rt" className="code h-[220px] w-full" spellCheck={false} value={text} onChange={(e) => setText(e.target.value)} placeholder="Paste the text you want to search" /></div>
        <div><span className="label">Matches highlighted {busy && <span className="font-normal">(working...)</span>}</span><Highlight text={text} matches={matches} /></div>
      </div>
      {res?.timedOut && <Notice error="The pattern took too long and was stopped. It may be catastrophic backtracking, where nested repeats such as (a+)+ try an enormous number of paths. Simplify the pattern." />}
      {res?.error && <Notice error={res.error} />}
      {res && !res.timedOut && !res.error && (
        <div className="panel space-y-3">
          <h2 className="font-display text-lg font-bold" data-testid="count">{matches.length} match{matches.length === 1 ? '' : 'es'}{res.truncated ? ' (showing the first 1000)' : ''}</h2>
          {matches.length > 0 && (
            <div className="max-h-[280px] overflow-auto rounded-xl border border-line"><table className="w-full text-left text-sm"><thead className="sticky top-0 bg-mist text-xs text-muted"><tr><th className="px-3 py-2">#</th><th className="px-3 py-2">Index</th><th className="px-3 py-2">Match</th><th className="px-3 py-2">Groups</th></tr></thead>
              <tbody>{matches.slice(0, 200).map((m, i) => (<tr key={i} className="border-t border-line"><td className="px-3 py-1.5 text-muted">{i + 1}</td><td className="px-3 py-1.5 font-mono">{m.index}</td><td className="px-3 py-1.5 font-mono">{m.text || '(empty)'}</td><td className="px-3 py-1.5 font-mono text-xs">{m.named ? Object.entries(m.named).map(([k, v]) => `${k}=${v}`).join(', ') : m.groups.map((g, j) => `$${j + 1}=${g ?? ''}`).join(', ')}</td></tr>))}</tbody></table></div>
          )}
        </div>
      )}
      <div className="panel space-y-3">
        <label className="label" htmlFor="rep">Replace with (optional, supports $1 and $&lt;name&gt;)</label>
        <input id="rep" className="field font-mono" value={replacement} onChange={(e) => setReplacement(e.target.value)} placeholder="$2-$1" />
        {replacement && res?.replaced != null && (<><textarea className="code h-[140px] w-full" readOnly value={res.replaced} aria-label="Result after replacing" /><CopyButton text={res.replaced} label="Copy result" /></>)}
      </div>
      <p className="text-xs text-muted">This uses the JavaScript regular expression engine of your browser. Patterns written for other languages, such as PCRE or Python, can behave slightly differently.</p>
    </div>
  );
}
