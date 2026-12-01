'use client';
import { useEffect, useState } from 'react';
import FileDrop from '@/components/FileDrop';
import { readFile, openPdf, openError, renderPage, canvasToBlob, blobBytes, downloadBytes, formatBytes, baseName } from '@/lib/pdf/engine';
import { assembleWithImages, optimizeStructure } from '@/lib/pdf/ops';
import { useTask, Notice } from '@/lib/ui';
import { usePersist } from '@/lib/usePersist';

const PRESETS = {
  light: { dpi: 190, q: 0.82, label: 'Light (190 dpi, best quality)' },
  balanced: { dpi: 140, q: 0.7, label: 'Balanced (140 dpi)' },
  strong: { dpi: 100, q: 0.55, label: 'Strong (100 dpi, smallest file)' },
  extreme: { dpi: 72, q: 0.45, label: 'Extreme (72 dpi, screen only)' },
};
const ORDER = ['light', 'balanced', 'strong', 'extreme'];

export default function CompressTool() {
  const [doc, setDoc] = useState(null);
  const [mode, setMode] = usePersist('compress.mode', 'image');
  const [preset, setPreset] = usePersist('compress.preset', 'balanced');
  const [target, setTarget] = useState('');
  const [result, setResult] = useState(null);
  const [progress, setProgress] = useState('');
  const { busy, error, run, setError, cancel } = useTask();
  useEffect(() => () => doc?.pdf?.destroy(), [doc]);

  const load = (files) => run(async () => {
    const f = files[0];
    try { const bytes = await readFile(f); const pdf = await openPdf(bytes); setDoc({ name: f.name, size: f.size, bytes, pdf, count: pdf.numPages }); setResult(null); }
    catch (e) { throw new Error(openError(e, f.name)); }
  });

  const rasterize = async (key, ctl) => {
    const { dpi, q } = PRESETS[key];
    const rep = {};
    for (let i = 0; i < doc.count; i++) {
      ctl.check();
      setProgress(`${PRESETS[key].label.split(' (')[0]}: page ${i + 1} of ${doc.count}`);
      const canvas = await renderPage(doc.pdf, i + 1, { scale: dpi / 72 });
      rep[i] = { bytes: await blobBytes(await canvasToBlob(canvas, 'image/jpeg', q)), type: 'jpg' };
      canvas.width = canvas.height = 0;
    }
    setProgress('Building the new PDF');
    return assembleWithImages(doc.bytes, rep);
  };

  const compress = () => run(async (ctl) => {
    setResult(null);
    let bytes, used = '';
    if (mode === 'structure') {
      setProgress('Rewriting the file');
      bytes = await optimizeStructure(doc.bytes);
    } else {
      const targetBytes = target ? Number(target) * 1048576 : 0;
      if (target && !(Number(target) > 0)) throw new Error('Enter the target size as a number of megabytes, for example 2.');
      const start = ORDER.indexOf(preset);
      const tries = targetBytes ? ORDER.slice(start) : [preset];
      for (const key of tries) {
        bytes = await rasterize(key, ctl); used = key;
        if (!targetBytes || bytes.length <= targetBytes) break;
      }
    }
    setProgress('');
    setResult({ bytes, size: bytes.length, used, missedTarget: mode === 'image' && target && bytes.length > Number(target) * 1048576 });
  });

  if (!doc) return (<div className="space-y-4"><FileDrop accept=".pdf,application/pdf" sample="pdf" title="Choose a PDF" onFiles={load} /><Notice error={error} /></div>);

  const saved = result ? Math.round((1 - result.size / doc.size) * 100) : 0;
  return (
    <div className="panel space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm"><span className="font-medium">{doc.name}</span> <span className="text-muted">({doc.count} pages, {formatBytes(doc.size)})</span></p>
        <button className="btn btn-sm" onClick={() => { setDoc(null); setResult(null); setError(''); }}>Choose another file</button>
      </div>
      <fieldset className="space-y-2">
        <legend className="label">Method</legend>
        <label className="flex gap-2 text-sm"><input type="radio" name="m" checked={mode === 'image'} onChange={() => setMode('image')} className="mt-1" />
          <span><span className="font-medium">Shrink images (large reduction).</span> <span className="text-muted">Every page is re-rendered as a compressed image. Text is no longer selectable or searchable.</span></span></label>
        <label className="flex gap-2 text-sm"><input type="radio" name="m" checked={mode === 'structure'} onChange={() => setMode('structure')} className="mt-1" />
          <span><span className="font-medium">Optimize structure (small reduction).</span> <span className="text-muted">Keeps text and quality exactly as they are. Removes unused data and picks the smaller of two rewrites. Often saves little, and can save nothing.</span></span></label>
      </fieldset>
      {mode === 'image' && (
        <div className="grid max-w-xl gap-3 sm:grid-cols-2">
          <div><label className="label" htmlFor="ps">Strength</label>
            <select id="ps" className="field" value={preset} onChange={(e) => setPreset(e.target.value)}>
              {ORDER.map((k) => <option key={k} value={k}>{PRESETS[k].label}</option>)}
            </select></div>
          <div><label className="label" htmlFor="tg">Target size in MB (optional)</label>
            <input id="tg" type="number" min="0.1" step="0.1" className="field" placeholder="For example 2" value={target} onChange={(e) => setTarget(e.target.value)} />
            <p className="mt-1 text-xs text-muted">If set, stronger levels are tried one by one until the file fits.</p></div>
        </div>
      )}
      <Notice error={error} />
      {progress && <Notice tone="info">{progress}</Notice>}
      <button className="btn btn-primary" disabled={busy} onClick={compress}>{busy ? 'Working...' : 'Compress'}</button>
      {busy && <button type="button" className="btn ml-2" onClick={cancel}>Cancel</button>}
      {result && (
        <div className="rounded-md border border-line bg-mist p-4 text-sm">
          <p><span className="font-medium">{formatBytes(doc.size)}</span> became <span className="font-medium">{formatBytes(result.size)}</span>{saved > 0 ? ` (${saved}% smaller)` : ''}{result.used ? `, using the ${result.used} level` : ''}.</p>
          {result.missedTarget && <p className="mt-1 text-danger">Even the strongest level could not reach {target} MB. Split the document, or reduce the page count, and compress the parts.</p>}
          {saved <= 0
            ? <p className="mt-1 text-danger">The result is not smaller than the original. Try the other method or a stronger setting, and keep your original file.</p>
            : <button className="btn btn-primary mt-3" onClick={() => downloadBytes(result.bytes, `${baseName(doc.name)}-compressed.pdf`)}>Download compressed PDF</button>}
        </div>
      )}
    </div>
  );
}
