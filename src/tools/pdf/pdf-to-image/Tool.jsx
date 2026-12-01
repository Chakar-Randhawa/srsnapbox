'use client';
import { useEffect, useState } from 'react';
import FileDrop from '@/components/FileDrop';
import { readFile, openPdf, openError, renderPage, canvasToBlob, blobExt, downloadBlob, zipAndDownload, baseName } from '@/lib/pdf/engine';
import { parseRanges } from '@/lib/pdf/ops';
import { useTask, Notice } from '@/lib/ui';
import { usePersist } from '@/lib/usePersist';

const TYPES = { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp' };

export default function PdfToImageTool() {
  const [doc, setDoc] = useState(null);
  const [format, setFormat] = usePersist('pdf2img.format', 'png');
  const [dpi, setDpi] = usePersist('pdf2img.dpi', 150);
  const [quality, setQuality] = usePersist('pdf2img.quality', 90);
  const [range, setRange] = useState('');
  const [progress, setProgress] = useState('');
  const [note, setNote] = useState('');
  const { busy, error, run, setError, cancel } = useTask();
  useEffect(() => () => doc?.pdf?.destroy(), [doc]);

  const load = (files) => run(async () => {
    const f = files[0];
    try { const pdf = await openPdf(await readFile(f)); setDoc({ name: f.name, pdf, count: pdf.numPages }); setNote(''); }
    catch (e) { throw new Error(openError(e, f.name)); }
  });

  const convert = () => run(async (ctl) => {
    const idx = range.trim() ? parseRanges(range, doc.count) : [...Array(doc.count).keys()];
    const base = baseName(doc.name);
    const out = []; let fellBack = false;
    for (let k = 0; k < idx.length; k++) {
      ctl.check();
      setProgress(`Rendering page ${idx[k] + 1} (${k + 1} of ${idx.length})`);
      const canvas = await renderPage(doc.pdf, idx[k] + 1, { scale: dpi / 72 });
      const blob = await canvasToBlob(canvas, TYPES[format], quality / 100);
      const ext = blobExt(blob);
      if (ext !== format) fellBack = true;
      out.push({ name: `${base}-page-${String(idx[k] + 1).padStart(3, '0')}.${ext}`, data: blob });
      canvas.width = canvas.height = 0;
    }
    setProgress('');
    setNote(fellBack ? 'Your browser cannot write WebP, so the pages were saved as PNG instead.' : '');
    if (out.length === 1) downloadBlob(out[0].data, out[0].name);
    else await zipAndDownload(out, `${base}-images.zip`);
  });

  if (!doc) return (<div className="space-y-4"><FileDrop accept=".pdf,application/pdf" sample="pdf" title="Choose a PDF" onFiles={load} /><Notice error={error} /></div>);

  return (
    <div className="panel space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm"><span className="font-medium">{doc.name}</span> <span className="text-muted">({doc.count} pages)</span></p>
        <button className="btn btn-sm" onClick={() => { setDoc(null); setError(''); }}>Choose another file</button>
      </div>
      <div className="grid gap-3 sm:grid-cols-4">
        <div><label className="label" htmlFor="fm">Format</label>
          <select id="fm" className="field" value={format} onChange={(e) => setFormat(e.target.value)}>
            <option value="png">PNG (lossless)</option><option value="jpg">JPG (smaller)</option><option value="webp">WebP (smallest)</option>
          </select></div>
        <div><label className="label" htmlFor="dp">Resolution</label>
          <select id="dp" className="field" value={dpi} onChange={(e) => setDpi(+e.target.value)}>
            <option value="72">72 dpi (screen)</option><option value="110">110 dpi</option><option value="150">150 dpi (default)</option><option value="200">200 dpi</option><option value="300">300 dpi (print)</option>
          </select></div>
        {format !== 'png' && <div><label className="label" htmlFor="ql">Quality: {quality}</label><input id="ql" type="range" min="50" max="100" className="w-full" value={quality} onChange={(e) => setQuality(+e.target.value)} /></div>}
        <div><label className="label" htmlFor="pg">Pages (blank = all)</label>
          <input id="pg" className="field" placeholder={`1-${doc.count}`} value={range} onChange={(e) => setRange(e.target.value)} /></div>
      </div>
      <p className="text-xs text-muted">Very large pages are scaled down automatically so the browser does not run out of memory.</p>
      <Notice error={error} />
      {progress && <Notice tone="info">{progress}</Notice>}
      {note && <Notice tone="info">{note}</Notice>}
      <button className="btn btn-primary" disabled={busy} onClick={convert}>{busy ? 'Converting...' : 'Convert and download'}</button>
      {busy && <button type="button" className="btn ml-2" onClick={cancel}>Cancel</button>}
    </div>
  );
}
