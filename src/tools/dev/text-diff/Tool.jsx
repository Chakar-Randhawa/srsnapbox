'use client';
import { useMemo, useState } from 'react';
import { diffLines, wordDiff } from '@/lib/dev/pure';
import { usePersist } from '@/lib/usePersist';
import { CopyButton, Stat } from '@/components/DevParts';
import { Notice } from '@/lib/ui';

const A = 'The quick brown fox\njumps over the lazy dog.\nThis line stays the same.\nOld line to remove';
const B = 'The quick red fox\njumps over the sleepy dog.\nThis line stays the same.\nA brand new line';

function Seg({ parts, tone }) {
  return parts.map((p, i) => (p.changed ? <mark key={i} className={`rounded px-0.5 ${tone === 'del' ? 'bg-danger/30' : 'bg-accent/30'} text-inherit`}>{p.s}</mark> : <span key={i}>{p.s}</span>));
}

/** Pairs removed and added lines that sit next to each other so that they can be shown side by side. */
function buildRows(lines) {
  const rows = []; let ia = 0, ib = 0, k = 0;
  while (k < lines.length) {
    if (lines[k].type === 'eq') { ia++; ib++; rows.push({ kind: 'eq', a: lines[k].a, an: ia, bn: ib }); k++; continue; }
    const dels = [], adds = [];
    while (k < lines.length && lines[k].type !== 'eq') { (lines[k].type === 'del' ? dels : adds).push(lines[k]); k++; }
    const n = Math.max(dels.length, adds.length);
    for (let i = 0; i < n; i++) {
      const d = dels[i], a = adds[i];
      const row = { kind: d && a ? 'chg' : d ? 'del' : 'add', an: d ? ++ia : null, bn: a ? ++ib : null, a: d?.a, b: a?.b };
      if (d && a) row.words = wordDiff(d.a, a.b);
      rows.push(row);
    }
  }
  return rows;
}

export default function DiffTool() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [ws, setWs] = usePersist('diff.ws', false);
  const [ic, setIc] = usePersist('diff.ic', false);
  const [view, setView] = usePersist('diff.view', 'split');
  const tooBig = a.split('\n').length + b.split('\n').length > 10000;
  const result = useMemo(() => (tooBig || (!a && !b) ? null : diffLines(a, b, { ignoreWhitespace: ws, ignoreCase: ic })), [a, b, ws, ic, tooBig]);
  const rows = useMemo(() => (result ? buildRows(result.lines) : []), [result]);
  const identical = result && !result.added && !result.removed;
  const patch = result ? result.lines.map((l) => (l.type === 'eq' ? `  ${l.a}` : l.type === 'del' ? `- ${l.a}` : `+ ${l.b}`)).join('\n') : '';
  const cell = { del: 'bg-danger/10', add: 'bg-accent/10', chg: '', eq: '' };

  return (
    <div className="space-y-4">
      <div className="panel flex flex-wrap items-center gap-4 text-sm">
        <label className="flex items-center gap-2"><input type="checkbox" checked={ws} onChange={(e) => setWs(e.target.checked)} /> Ignore spaces</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={ic} onChange={(e) => setIc(e.target.checked)} /> Ignore capital letters</label>
        <div className="flex gap-1" role="tablist">{[['split', 'Side by side'], ['unified', 'Unified']].map(([k, l]) => <button key={k} role="tab" aria-selected={view === k} className={`btn btn-sm ${view === k ? 'btn-primary' : ''}`} onClick={() => setView(k)}>{l}</button>)}</div>
        <div className="ml-auto flex gap-2"><button className="btn btn-sm" onClick={() => { setA(A); setB(B); }}>Sample</button><button className="btn btn-sm" onClick={() => { setA(b); setB(a); }}>Swap</button><button className="btn btn-sm" onClick={() => { setA(''); setB(''); }}>Clear</button></div>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div><label className="label" htmlFor="da">Original text</label><textarea id="da" className="code h-[220px] w-full" spellCheck={false} value={a} onChange={(e) => setA(e.target.value)} /></div>
        <div><label className="label" htmlFor="db">Changed text</label><textarea id="db" className="code h-[220px] w-full" spellCheck={false} value={b} onChange={(e) => setB(e.target.value)} /></div>
      </div>
      {tooBig && <Notice error="These texts are very long. Compare up to about 10,000 lines in total at a time." />}
      {result?.approximate && <Notice tone="info">The texts are very different, so the result shows the changed block as removed and added instead of line by line.</Notice>}
      {result && (<>
        <div className="grid grid-cols-3 gap-3"><Stat label="Added lines" value={result.added} /><Stat label="Removed lines" value={result.removed} /><Stat label="Result" value={identical ? 'Identical' : 'Different'} /></div>
        {identical ? <p className="text-sm font-semibold text-accent-dark">The two texts are the same{ws || ic ? ' with the chosen options' : ''}.</p> : (
          <div className="overflow-hidden rounded-2xl border border-line" data-testid="diff">
            <div className="max-h-[520px] overflow-auto">
              {view === 'split' ? (
                <table className="w-full table-fixed border-collapse font-mono text-[13px]"><tbody>
                  {rows.map((r, i) => (<tr key={i} className="align-top">
                    <td className="w-10 select-none border-r border-line px-2 text-right text-xs text-muted">{r.an}</td>
                    <td className={`whitespace-pre-wrap break-words px-2 py-0.5 ${r.kind === 'del' || r.kind === 'chg' ? 'bg-danger/10' : ''}`}>{r.words ? <Seg parts={r.words.left} tone="del" /> : r.a}</td>
                    <td className="w-10 select-none border-x border-line px-2 text-right text-xs text-muted">{r.bn}</td>
                    <td className={`whitespace-pre-wrap break-words px-2 py-0.5 ${r.kind === 'add' || r.kind === 'chg' ? 'bg-accent/10' : ''}`}>{r.words ? <Seg parts={r.words.right} tone="add" /> : r.kind === 'eq' ? r.a : r.b}</td>
                  </tr>))}
                </tbody></table>
              ) : (
                <pre className="font-mono text-[13px]">{result.lines.map((l, i) => (<div key={i} className={`whitespace-pre-wrap break-words px-3 py-0.5 ${l.type === 'del' ? 'bg-danger/10' : l.type === 'add' ? 'bg-accent/10' : ''}`}><span className="select-none text-muted">{l.type === 'del' ? '- ' : l.type === 'add' ? '+ ' : '  '}</span>{l.type === 'add' ? l.b : l.a}</div>))}</pre>
              )}
            </div>
          </div>
        )}
        <CopyButton text={patch} label="Copy as a unified list" />
      </>)}
    </div>
  );
}
