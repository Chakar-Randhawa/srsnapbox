'use client';
import { useEffect, useRef, useState } from 'react';
import FileDrop from '@/components/FileDrop';
import { loadBitmap, newCanvas, encode, outName, saveResults } from '@/lib/image/browser';
import { useTask, Notice } from '@/lib/ui';

function applyEffects(canvas, rects, mode, strength) {
  const ctx = canvas.getContext('2d');
  const block = Math.max(2, Math.round((canvas.width * strength) / 2000));
  for (const r of rects) {
    const x = Math.round(r.x * canvas.width), y = Math.round(r.y * canvas.height);
    const w = Math.max(1, Math.round(r.w * canvas.width)), h = Math.max(1, Math.round(r.h * canvas.height));
    if (mode === 'solid') { ctx.fillStyle = '#000'; ctx.fillRect(x, y, w, h); continue; }
    const passes = mode === 'blur' ? [block, Math.max(2, Math.round(block / 2))] : [block];
    for (const b of passes) {
      const sw = Math.max(1, Math.round(w / b)), sh = Math.max(1, Math.round(h / b));
      const small = newCanvas(sw, sh);
      small.getContext('2d').drawImage(canvas, x, y, w, h, 0, 0, sw, sh);
      ctx.imageSmoothingEnabled = mode === 'blur';
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(small, 0, 0, sw, sh, x, y, w, h);
    }
  }
}

export default function BlurTool() {
  const [file, setFile] = useState(null);
  const [bmp, setBmp] = useState(null);
  const [marks, setMarks] = useState([]);
  const [draft, setDraft] = useState(null);
  const [mode, setMode] = useState('pixelate');
  const [strength, setStrength] = useState(40);
  const [format, setFormat] = useState('png');
  const view = useRef(null), box = useRef(null), start = useRef(null);
  const { busy, error, run, setError } = useTask();

  useEffect(() => () => bmp?.close?.(), [bmp]);
  const load = (files) => run(async () => { const b = await loadBitmap(files[0]); setBmp(b); setFile(files[0]); setMarks([]); });

  useEffect(() => {
    if (!bmp || !view.current) return;
    const k = Math.min(1, 900 / bmp.width), c = view.current;
    c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    applyEffects(c, marks, mode, strength);
  }, [bmp, marks, mode, strength]);

  const frac = (e) => { const r = box.current.getBoundingClientRect(); return { x: Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), y: Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)) }; };
  const down = (e) => { e.currentTarget.setPointerCapture(e.pointerId); start.current = frac(e); setDraft({ ...start.current, w: 0, h: 0 }); };
  const move = (e) => { if (!start.current) return; const p = frac(e), s = start.current; setDraft({ x: Math.min(s.x, p.x), y: Math.min(s.y, p.y), w: Math.abs(p.x - s.x), h: Math.abs(p.y - s.y) }); };
  const up = () => { if (draft && draft.w > 0.01 && draft.h > 0.01) setMarks((m) => [...m, draft]); start.current = null; setDraft(null); };

  const save = () => run(async () => {
    if (!marks.length) throw new Error('Drag over the area you want to hide first.');
    if (bmp.width * bmp.height > 64e6) throw new Error('This image is too large for the browser to process safely.');
    const c = newCanvas(bmp.width, bmp.height);
    c.getContext('2d').drawImage(bmp, 0, 0);
    applyEffects(c, marks, mode, strength);
    const { blob, ext } = await encode(c, format, 0.92);
    await saveResults([{ blob, name: outName(file.name, '-hidden', ext) }], 'hidden.zip');
  });

  if (!file) return (<div className="space-y-4"><FileDrop accept="image/*" sample="image" title="Choose an image" onFiles={load} /><Notice error={error} /></div>);

  return (
    <div className="space-y-4">
      <div className="panel grid gap-3 sm:grid-cols-4">
        <div><label className="label" htmlFor="bm">Effect</label>
          <select id="bm" className="field" value={mode} onChange={(e) => setMode(e.target.value)}><option value="pixelate">Pixelate</option><option value="blur">Blur</option><option value="solid">Solid black box</option></select></div>
        {mode !== 'solid' && <div><label className="label" htmlFor="bs">Strength: {strength}</label><input id="bs" type="range" min="10" max="100" className="w-full" value={strength} onChange={(e) => setStrength(+e.target.value)} /></div>}
        <div><label className="label" htmlFor="bf">Save as</label><select id="bf" className="field" value={format} onChange={(e) => setFormat(e.target.value)}><option value="png">PNG</option><option value="jpg">JPG</option></select></div>
        <div className="flex items-end gap-2">
          <button className="btn btn-sm" disabled={!marks.length} onClick={() => setMarks((m) => m.slice(0, -1))}>Undo</button>
          <button className="btn btn-sm" onClick={() => { setFile(null); setBmp(null); setError(''); }}>Other image</button>
        </div>
      </div>
      <p className="text-sm text-muted">Drag over each face, plate number or detail to hide. The preview shows the real effect. For anything truly sensitive, such as account numbers, use the solid box: blur and pixelation can sometimes be partly reversed.</p>
      <div className="mx-auto max-w-[900px]">
        <div ref={box} className="relative select-none overflow-hidden rounded border border-line" style={{ touchAction: 'none', cursor: 'crosshair' }} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          <canvas ref={view} className="block w-full" />
          {draft && <div className="absolute border-2 border-dashed border-accent" style={{ left: `${draft.x * 100}%`, top: `${draft.y * 100}%`, width: `${draft.w * 100}%`, height: `${draft.h * 100}%` }} />}
        </div>
      </div>
      <Notice error={error} />
      <div className="panel flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">{marks.length} area{marks.length === 1 ? '' : 's'} hidden</p>
        <button className="btn btn-primary" disabled={busy} onClick={save}>{busy ? 'Saving...' : 'Download image'}</button>
      </div>
    </div>
  );
}
