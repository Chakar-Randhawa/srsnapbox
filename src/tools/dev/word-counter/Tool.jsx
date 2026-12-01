'use client';
import { useMemo, useState } from 'react';
import { analyzeText, minutesLabel } from '@/lib/dev/pure';
import { CopyButton, Stat } from '@/components/DevParts';

const LIMITS = [['X (Twitter) post', 280], ['SMS, one message', 160], ['Meta description', 160], ['Page title', 60], ['Instagram caption', 2200], ['LinkedIn post', 3000]];

export default function WordCounterTool() {
  const [text, setText] = useState('');
  const s = useMemo(() => analyzeText(text), [text]);
  const summary = `Words: ${s.words}\nCharacters: ${s.characters}\nCharacters without spaces: ${s.charactersNoSpaces}\nSentences: ${s.sentences}\nParagraphs: ${s.paragraphs}\nReading time: ${minutesLabel(s.readingMinutes)}`;
  return (
    <div className="space-y-4">
      <div><div className="mb-1 flex items-center justify-between"><label className="label !mb-0" htmlFor="wc">Your text</label>
        <div className="flex gap-2"><label className="btn btn-sm cursor-pointer">Open .txt<input type="file" hidden accept=".txt,.md,text/plain" onChange={(e) => { const f = e.target.files[0]; if (f) f.text().then(setText); e.target.value = ''; }} /></label><button className="btn btn-sm" onClick={() => setText('')}>Clear</button></div></div>
        <textarea id="wc" className="code h-[300px] w-full font-sans text-base" spellCheck value={text} onChange={(e) => setText(e.target.value)} placeholder="Type or paste your text here. The counts update as you type." /></div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4" aria-live="polite">
        <Stat label="Words" value={s.words.toLocaleString('en-US')} /><Stat label="Characters" value={s.characters.toLocaleString('en-US')} sub={`${s.charactersNoSpaces.toLocaleString('en-US')} without spaces`} />
        <Stat label="Sentences" value={s.sentences} /><Stat label="Paragraphs" value={s.paragraphs} />
        <Stat label="Reading time" value={minutesLabel(s.readingMinutes)} sub="at 225 words a minute" /><Stat label="Speaking time" value={minutesLabel(s.speakingMinutes)} sub="at 130 words a minute" />
        <Stat label="Average word" value={`${s.avgWord} letters`} /><Stat label="Longest word" value={s.longest || '-'} />
      </div>
      <CopyButton text={summary} label="Copy the counts" />
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="panel space-y-3"><h2 className="font-display text-lg font-bold">Limits</h2>
          {LIMITS.map(([n, max]) => { const over = s.characters > max; const pct = Math.min(100, (s.characters / max) * 100); return (<div key={n}><div className="flex justify-between text-sm"><span>{n}</span><span className={over ? 'font-semibold text-danger' : 'text-muted'}>{s.characters} / {max}{over ? ` (${s.characters - max} over)` : ''}</span></div><div className="mt-1 h-2 overflow-hidden rounded-full bg-line"><div className={`h-full rounded-full ${over ? 'bg-danger' : 'bg-accent'}`} style={{ width: `${pct}%` }} /></div></div>); })}</div>
        <div className="panel"><h2 className="font-display text-lg font-bold">Most used words</h2>
          {s.keywords.length ? <table className="mt-3 w-full text-left text-sm"><thead className="text-xs text-muted"><tr><th className="pb-2">Word</th><th className="pb-2">Times</th><th className="pb-2">Share</th></tr></thead><tbody>{s.keywords.map((k) => <tr key={k.word} className="border-t border-line"><td className="py-1.5 font-semibold">{k.word}</td><td>{k.count}</td><td className="text-muted">{k.pct}%</td></tr>)}</tbody></table> : <p className="mt-3 text-sm text-muted">Common words such as the, and and of are left out. Write some text to see your top words.</p>}</div>
      </div>
    </div>
  );
}
