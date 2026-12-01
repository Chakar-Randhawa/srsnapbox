'use client';
import { useMemo, useState } from 'react';
import FileDrop from '@/components/FileDrop';
import { encodeText, decodeText, bytesToB64, b64ToBytes, sniffType } from '@/lib/dev/pure';
import { CopyButton, downloadText } from '@/components/DevParts';
import { downloadBytes, formatBytes } from '@/lib/pdf/engine';
import { Notice, useTask } from '@/lib/ui';

const wrap76 = (s) => s.replace(/(.{76})/g, '$1\n').trim();

export default function Base64Tool() {
  const [tab, setTab] = useState('text');
  const [mode, setMode] = useState('encode');
  const [input, setInput] = useState('');
  const [urlSafe, setUrlSafe] = useState(false);
  const [pad, setPad] = useState(true);
  const [wrap, setWrap] = useState(false);
  const [file, setFile] = useState(null);
  const [fileOut, setFileOut] = useState('');
  const [asDataUrl, setAsDataUrl] = useState(false);
  const [dec, setDec] = useState('');
  const { error, run } = useTask();

  const text = useMemo(() => {
    if (!input) return { out: '', err: '' };
    try { const out = mode === 'encode' ? encodeText(input, { urlSafe, pad }) : decodeText(input); return { out: mode === 'encode' && wrap ? wrap76(out) : out, err: '' }; }
    catch (e) { return { out: '', err: e.message }; }
  }, [input, mode, urlSafe, pad, wrap]);

  const onFile = (files) => run(async () => { const f = files[0]; const u8 = new Uint8Array(await f.arrayBuffer()); setFile({ name: f.name, size: f.size, type: f.type || sniffType(u8).mime }); setFileOut(bytesToB64(u8)); });
  const decoded = useMemo(() => {
    if (!dec.trim()) return null;
    try { const body = dec.replace(/^data:[^,]*;base64,/i, ''); const u8 = b64ToBytes(body); return { u8, type: sniffType(u8) }; } catch (e) { return { err: e.message }; }
  }, [dec]);
  const fileShown = file ? (asDataUrl ? `data:${file.type};base64,${fileOut}` : fileOut) : '';

  return (
    <div className="space-y-4">
      <div role="tablist" className="flex gap-2">{[['text', 'Text'], ['file', 'File to Base64'], ['tofile', 'Base64 to file']].map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} className={`btn ${tab === k ? 'btn-primary' : ''}`} onClick={() => setTab(k)}>{l}</button>)}</div>
      {tab === 'text' && (
        <>
          <div className="panel flex flex-wrap items-center gap-4 text-sm">
            <div className="flex gap-1" role="radiogroup" aria-label="Direction">{['encode', 'decode'].map((m) => <button key={m} role="radio" aria-checked={mode === m} className={`btn btn-sm ${mode === m ? 'btn-primary' : ''}`} onClick={() => setMode(m)}>{m === 'encode' ? 'Encode' : 'Decode'}</button>)}</div>
            {mode === 'encode' && (<>
              <label className="flex items-center gap-2"><input type="checkbox" checked={urlSafe} onChange={(e) => setUrlSafe(e.target.checked)} /> URL-safe (- and _)</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={pad} onChange={(e) => setPad(e.target.checked)} /> Keep = padding</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={wrap} onChange={(e) => setWrap(e.target.checked)} /> Wrap at 76 characters</label>
            </>)}
            <button className="btn btn-sm ml-auto" disabled={!text.out} onClick={() => { setInput(text.out); setMode(mode === 'encode' ? 'decode' : 'encode'); }}>Swap</button>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <div><label className="label" htmlFor="b-in">{mode === 'encode' ? 'Text to encode' : 'Base64 to decode'}</label><textarea id="b-in" className="code h-[260px] w-full" spellCheck={false} value={input} onChange={(e) => setInput(e.target.value)} /></div>
            <div><label className="label" htmlFor="b-out">Result</label><textarea id="b-out" className="code h-[260px] w-full" readOnly value={text.out} /></div>
          </div>
          <Notice error={text.err} />
          <div className="flex gap-2"><CopyButton text={text.out} label="Copy result" /><button className="btn btn-sm" onClick={() => { setInput(''); }}>Clear</button><button className="btn btn-sm" disabled={!text.out} onClick={() => downloadText(text.out, mode === 'encode' ? 'encoded.txt' : 'decoded.txt')}>Download</button></div>
          <p className="text-xs text-muted">Text is converted as UTF-8, so accents, Urdu, Arabic, emoji and other scripts work.</p>
        </>
      )}
      {tab === 'file' && (
        <>
          <FileDrop accept="*/*" title="Choose any file" hint="Images, PDFs, fonts and other files are turned into Base64 text on your device." onFiles={onFile} />
          <Notice error={error} />
          {file && (<div className="panel space-y-3">
            <p className="text-sm"><span className="font-semibold">{file.name}</span> <span className="text-muted">({formatBytes(file.size)}, {file.type}). Base64 is about a third larger than the file.</span></p>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={asDataUrl} onChange={(e) => setAsDataUrl(e.target.checked)} /> Add the data: URL prefix</label>
            <textarea className="code h-[220px] w-full" readOnly value={fileShown.length > 200000 ? `${fileShown.slice(0, 200000)}...` : fileShown} aria-label="Base64 of the file" />
            {fileShown.length > 200000 && <p className="text-xs text-muted">The box shows the first 200,000 characters. Copy and download contain everything.</p>}
            <div className="flex gap-2"><CopyButton text={fileShown} label="Copy all" /><button className="btn btn-sm" onClick={() => downloadText(fileShown, `${file.name}.base64.txt`)}>Download .txt</button></div>
          </div>)}
        </>
      )}
      {tab === 'tofile' && (
        <div className="space-y-3">
          <div><label className="label" htmlFor="d-in">Paste Base64, or a data: URL</label><textarea id="d-in" className="code h-[220px] w-full" spellCheck={false} value={dec} onChange={(e) => setDec(e.target.value)} /></div>
          {decoded?.err && <Notice error={decoded.err} />}
          {decoded?.u8 && (<div className="panel flex flex-wrap items-center gap-3 text-sm">
            <p>Detected <span className="font-semibold">{decoded.type.mime}</span>, {formatBytes(decoded.u8.length)}.</p>
            {decoded.type.mime.startsWith('image/') && /* eslint-disable-next-line @next/next/no-img-element */ <img alt="Decoded preview" className="h-16 rounded border border-line" src={`data:${decoded.type.mime};base64,${bytesToB64(decoded.u8)}`} />}
            <button className="btn btn-primary btn-sm ml-auto" onClick={() => downloadBytes(decoded.u8, `decoded.${decoded.type.ext}`, decoded.type.mime)}>Download decoded.{decoded.type.ext}</button>
          </div>)}
        </div>
      )}
    </div>
  );
}
