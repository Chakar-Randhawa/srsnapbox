'use client';
import { useEffect, useRef, useState } from 'react';
import FileDrop from '@/components/FileDrop';
import { ALGS, hashHex, hmacHex } from '@/lib/dev/pure';
import { usePersist } from '@/lib/usePersist';
import { CopyButton } from '@/components/DevParts';
import { formatBytes } from '@/lib/pdf/engine';
import { Notice } from '@/lib/ui';

export default function HashTool() {
  const [source, setSource] = useState('text');
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const [upper, setUpper] = usePersist('hash.upper', false);
  const [hmac, setHmac] = useState(false);
  const [key, setKey] = useState('');
  const [compare, setCompare] = useState('');
  const [hashes, setHashes] = useState({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const run = useRef(0);

  useEffect(() => {
    const id = ++run.current;
    (async () => {
      try {
        let bytes;
        if (source === 'text') bytes = new TextEncoder().encode(text);
        else if (file) { setBusy(true); bytes = new Uint8Array(await file.arrayBuffer()); }
        else { setHashes({}); return; }
        const kb = new TextEncoder().encode(key);
        const next = {};
        for (const a of ALGS) {
          if (hmac) next[a] = a === 'MD5' ? null : await hmacHex(a, kb, bytes);
          else next[a] = await hashHex(a, bytes);
        }
        if (id === run.current) { setHashes(next); setError(''); setBusy(false); }
      } catch (e) { if (id === run.current) { setError('This file could not be read.'); setBusy(false); } }
    })();
  }, [source, text, file, hmac, key]);

  const show = (h) => (h ? (upper ? h.toUpperCase() : h) : '');
  const want = compare.trim().toLowerCase().replace(/\s+/g, '');
  const matched = want ? ALGS.find((a) => hashes[a] && hashes[a] === want) : null;

  return (
    <div className="space-y-4">
      <div role="tablist" className="flex gap-2">{[['text', 'Text'], ['file', 'File']].map(([k, l]) => <button key={k} role="tab" aria-selected={source === k} className={`btn ${source === k ? 'btn-primary' : ''}`} onClick={() => setSource(k)}>{l}</button>)}</div>
      {source === 'text'
        ? <div><label className="label" htmlFor="h-in">Text to hash</label><textarea id="h-in" className="code h-[160px] w-full" spellCheck={false} value={text} onChange={(e) => setText(e.target.value)} placeholder="Type or paste text. The hashes update as you type." /></div>
        : <div className="space-y-2"><FileDrop accept="*/*" title="Choose a file" hint="Check a download against the checksum its publisher lists." onFiles={(f) => setFile(f[0])} />{file && <p className="text-sm"><span className="font-semibold">{file.name}</span> <span className="text-muted">({formatBytes(file.size)}){busy ? ', hashing...' : ''}</span></p>}</div>}
      <div className="panel flex flex-wrap items-center gap-4 text-sm">
        <label className="flex items-center gap-2"><input type="checkbox" checked={upper} onChange={(e) => setUpper(e.target.checked)} /> Uppercase</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={hmac} onChange={(e) => setHmac(e.target.checked)} /> HMAC with a secret key</label>
        {hmac && <input className="field max-w-xs font-mono" aria-label="HMAC secret key" placeholder="Secret key" value={key} onChange={(e) => setKey(e.target.value)} />}
      </div>
      <Notice error={error} />
      <ul className="space-y-2">
        {ALGS.map((a) => (
          <li key={a} className={`rounded-2xl border bg-surface p-3 ${matched === a ? 'border-accent ring-2 ring-accent/30' : 'border-line'}`}>
            <div className="flex items-center justify-between gap-2"><span className="text-xs font-bold text-muted">{hmac ? `HMAC-${a}` : a}{a === 'MD5' || a === 'SHA-1' ? ' (not secure for passwords or signatures)' : ''}</span><CopyButton text={show(hashes[a])} /></div>
            <p className="mt-1 break-all font-mono text-sm" data-testid={`hash-${a}`}>{hmac && a === 'MD5' ? 'HMAC-MD5 is not offered. Use a SHA algorithm.' : show(hashes[a]) || (busy ? 'Calculating...' : '')}</p>
          </li>
        ))}
      </ul>
      <div className="panel space-y-2"><label className="label" htmlFor="cmp">Compare with a hash you were given</label>
        <input id="cmp" className="field font-mono" spellCheck={false} value={compare} onChange={(e) => setCompare(e.target.value)} placeholder="Paste the expected hash" />
        {want && (matched ? <p className="text-sm font-semibold text-accent-dark">It matches the {hmac ? 'HMAC-' : ''}{matched} hash above.</p> : <p className="text-sm font-semibold text-danger">It does not match any of the hashes above.</p>)}</div>
      <p className="text-xs text-muted">Hashing runs in your browser. Files are read on your device and are not uploaded.</p>
    </div>
  );
}
