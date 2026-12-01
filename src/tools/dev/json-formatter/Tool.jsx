'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { parseJson, repairJson, sortKeysDeep, jsonStats, positionToLineCol } from '@/lib/dev/pure';
import { usePersist } from '@/lib/usePersist';
import { CopyButton, Stat, downloadText } from '@/components/DevParts';
import { Notice } from '@/lib/ui';

const SAMPLE = `{"name":"SRSnapBox","tools":20,"private":true,"categories":["pdf","image"],"links":{"home":"https://example.com","docs":null},"price":0.0}`;

function Tree({ value, name, depth = 0 }) {
  const isObj = value && typeof value === 'object';
  if (!isObj) {
    const cls = typeof value === 'string' ? 'text-accent-dark' : value === null ? 'text-muted' : 'text-ink';
    return <div className="font-mono text-[13px]" style={{ paddingLeft: depth * 16 }}>{name !== undefined && <span className="text-muted">{name}: </span>}<span className={cls}>{JSON.stringify(value)}</span></div>;
  }
  const entries = Array.isArray(value) ? value.map((v, i) => [i, v]) : Object.entries(value);
  return (
    <details open={depth < 2} className="font-mono text-[13px]" style={{ paddingLeft: depth * 16 }}>
      <summary className="cursor-pointer select-none">{name !== undefined && <span className="text-muted">{name}: </span>}<span className="text-muted">{Array.isArray(value) ? `[${entries.length}]` : `{${entries.length}}`}</span></summary>
      {entries.map(([k, v]) => <Tree key={k} name={k} value={v} depth={1} />)}
    </details>
  );
}

export default function JsonFormatterTool() {
  const [input, setInput] = useState('');
  const [indent, setIndent] = usePersist('json.indent', '2');
  const [sort, setSort] = usePersist('json.sort', false);
  const [view, setView] = useState('text');
  const [out, setOut] = useState('');
  const [note, setNote] = useState('');
  const area = useRef(null);
  const big = input.length > 2_000_000;
  const [tick, setTick] = useState(0);

  const parsed = useMemo(() => (input.trim() && !big ? parseJson(input) : null), [input, big, tick]); // eslint-disable-line react-hooks/exhaustive-deps
  const stats = useMemo(() => (parsed?.ok ? jsonStats(parsed.value) : null), [parsed]);
  const fmt = (v, ind) => JSON.stringify(sort ? sortKeysDeep(v) : v, null, ind === 'tab' ? '\t' : ind === 'min' ? 0 : +ind);

  useEffect(() => { if (parsed?.ok) setOut(fmt(parsed.value, indent)); else if (!input.trim()) setOut(''); }, [parsed, indent, sort]); // eslint-disable-line react-hooks/exhaustive-deps

  const errLine = parsed && !parsed.ok && parsed.line ? input.split('\n')[parsed.line - 1] ?? '' : '';
  const jump = () => {
    if (!area.current || !parsed || parsed.ok) return;
    const lines = input.split('\n'); let pos = 0; for (let i = 0; i < parsed.line - 1; i++) pos += lines[i].length + 1; pos += Math.max(0, parsed.col - 1);
    area.current.focus(); area.current.setSelectionRange(pos, Math.min(input.length, pos + 1));
  };
  const fix = () => {
    const r = repairJson(input);
    if (!r.total) { setNote('Nothing to repair. The mistake is something else, see the message.'); return; }
    setInput(r.text);
    const c = r.changes, bits = [c.comments && `${c.comments} comment(s) removed`, c.trailingCommas && `${c.trailingCommas} trailing comma(s) removed`, c.singleQuotes && `${c.singleQuotes} single-quoted string(s) converted`, c.unquotedKeys && `${c.unquotedKeys} unquoted key(s) quoted`].filter(Boolean);
    setNote(`Repaired: ${bits.join(', ')}.`);
  };
  const openFile = (f) => { if (f) f.text().then((t) => { setInput(t); setNote(''); }); };

  return (
    <div className="space-y-4">
      <div className="panel flex flex-wrap items-end gap-3">
        <div><label className="label" htmlFor="ind">Indent</label>
          <select id="ind" className="field min-h-[40px] w-32" value={indent} onChange={(e) => setIndent(e.target.value)}><option value="2">2 spaces</option><option value="4">4 spaces</option><option value="tab">Tab</option><option value="min">Minified</option></select></div>
        <label className="flex items-center gap-2 pb-2.5 text-sm"><input type="checkbox" checked={sort} onChange={(e) => setSort(e.target.checked)} /> Sort keys A to Z</label>
        <div className="ml-auto flex flex-wrap gap-2">
          <label className="btn btn-sm cursor-pointer">Open file<input type="file" hidden accept=".json,application/json,text/plain" onChange={(e) => { openFile(e.target.files[0]); e.target.value = ''; }} /></label>
          <button className="btn btn-sm" onClick={() => { setInput(SAMPLE); setNote(''); }}>Sample</button>
          <button className="btn btn-sm" onClick={() => { setInput(''); setOut(''); setNote(''); }}>Clear</button>
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <label className="label" htmlFor="jin">Paste your JSON</label>
          <textarea id="jin" ref={area} className="code h-[420px] w-full" spellCheck={false} value={input} onChange={(e) => { setInput(e.target.value); setNote(''); }} placeholder='{"paste": "your JSON here"}' />
        </div>
        <div>
          <div className="mb-1 flex items-center justify-between"><span className="label !mb-0">Result</span>
            <div className="flex gap-1" role="tablist">{['text', 'tree'].map((v) => <button key={v} role="tab" aria-selected={view === v} className={`btn btn-sm ${view === v ? 'btn-primary' : ''}`} onClick={() => setView(v)}>{v === 'text' ? 'Text' : 'Tree'}</button>)}</div></div>
          {view === 'text'
            ? <textarea className="code h-[420px] w-full" readOnly value={out} aria-label="Formatted JSON" />
            : <div className="h-[420px] overflow-auto rounded-xl border border-line bg-surface p-3">{parsed?.ok ? <Tree value={parsed.value} /> : <p className="text-sm text-muted">Valid JSON appears here as a tree.</p>}</div>}
        </div>
      </div>
      {big && <Notice tone="info">This is a large file, so it is not checked while you type. Press Validate.<button className="btn btn-sm ml-2" onClick={() => setTick((t) => t + 1)}>Validate</button></Notice>}
      {parsed && !parsed.ok && (
        <div role="alert" className="rounded-2xl border border-danger/30 bg-danger/10 p-4 text-sm">
          <p className="font-semibold text-danger">Invalid JSON, line {parsed.line}, column {parsed.col}</p>
          <p className="mt-1">{parsed.message}.</p>
          {errLine && <pre className="mt-2 overflow-x-auto rounded-lg bg-surface p-2 font-mono text-xs">{errLine.slice(Math.max(0, parsed.col - 40), parsed.col + 40)}{'\n'}{' '.repeat(Math.min(40, parsed.col - 1))}^</pre>}
          <div className="mt-3 flex flex-wrap gap-2"><button className="btn btn-sm" onClick={jump}>Go to the error</button><button className="btn btn-sm btn-primary" onClick={fix}>Fix common mistakes</button></div>
        </div>
      )}
      {note && <Notice tone="info">{note}</Notice>}
      {parsed?.ok && (
        <div className="space-y-3">
          <p className="flex items-center gap-2 text-sm font-semibold text-accent-dark">Valid JSON</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4"><Stat label="Keys" value={stats.keys} /><Stat label="Objects" value={stats.objects} /><Stat label="Arrays" value={stats.arrays} /><Stat label="Depth" value={stats.depth} /></div>
          <div className="flex flex-wrap gap-2"><CopyButton text={out} label="Copy result" /><button className="btn btn-sm" onClick={() => downloadText(out, 'formatted.json', 'application/json')}>Download .json</button>
            <button className="btn btn-sm" onClick={() => setInput(JSON.stringify(parsed.value))}>Minify input</button></div>
        </div>
      )}
    </div>
  );
}
