'use client';
import { useMemo, useState } from 'react';
import { CASES, convertCase } from '@/lib/dev/pure';
import { usePersist } from '@/lib/usePersist';
import { CopyButton, downloadText } from '@/components/DevParts';

export default function CaseTool() {
  const [text, setText] = useState('');
  const [mode, setMode] = usePersist('case.mode', 'title');
  const out = useMemo(() => convertCase(text, mode), [text, mode]);
  return (
    <div className="space-y-4">
      <div><div className="mb-1 flex items-center justify-between"><label className="label !mb-0" htmlFor="ci">Your text</label><button className="btn btn-sm" onClick={() => setText('')}>Clear</button></div>
        <textarea id="ci" className="code h-[180px] w-full font-sans text-base" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type or paste text, then choose a style" /></div>
      <div role="radiogroup" aria-label="Case style" className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {CASES.map(([k, l]) => <button key={k} role="radio" aria-checked={mode === k} onClick={() => setMode(k)} className={`btn ${mode === k ? 'btn-primary' : ''}`}>{l}</button>)}
      </div>
      <div><label className="label" htmlFor="co">Result</label><textarea id="co" className="code h-[180px] w-full font-sans text-base" readOnly value={out} data-testid="case-out" /></div>
      <div className="flex flex-wrap gap-2"><CopyButton text={out} label="Copy result" /><button className="btn btn-sm" disabled={!out} onClick={() => setText(out)}>Use result as input</button><button className="btn btn-sm" disabled={!out} onClick={() => downloadText(out, 'converted.txt')}>Download</button></div>
      <p className="text-xs text-muted">Title Case keeps small words such as of, the and and in lower case, except at the start and end. Style guides differ on this, so check yours for formal work.</p>
    </div>
  );
}
