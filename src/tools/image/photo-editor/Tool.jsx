'use client';
import { useEffect, useRef, useState } from 'react';
import FileDrop from '@/components/FileDrop';
import { loadBitmap, newCanvas, encode, outName, sourceFormat, saveResults } from '@/lib/image/browser';
import { adjustPixels, autoEnhance } from '@/lib/image/pure';
import { useTask, Notice } from '@/lib/ui';

const BASE = { rot: 0, flipH: false, flipV: false, b: 0, c: 0, s: 0, gray: false, sepia: false };
const PRESETS = { Original: {}, 'Black and white': { gray: true, c: 10 }, Vivid: { s: 30, c: 12 }, Warm: { sepia: true, b: 6 }, Soft: { c: -12, b: 6, s: -10 } };

function render(bmp, st, maxDim) {
  const k = maxDim ? Math.min(1, maxDim / Math.max(bmp.width, bmp.height)) : 1;
  const sw = Math.round(bmp.width * k), sh = Math.round(bmp.height * k), swap = st.rot % 180 !== 0;
  const c = newCanvas(swap ? sh : sw, swap ? sw : sh), x = c.getContext('2d');
  x.imageSmoothingQuality = 'high';
  x.translate(c.width / 2, c.height / 2);
  x.scale(st.flipH ? -1 : 1, st.flipV ? -1 : 1);
  x.rotate((st.rot * Math.PI) / 180);
  x.drawImage(bmp, -sw / 2, -sh / 2, sw, sh);
  if (st.b || st.c || st.s || st.gray || st.sepia) {
    x.setTransform(1, 0, 0, 1, 0, 0);
    const img = x.getImageData(0, 0, c.width, c.height);
    adjustPixels(img.data, st);
    x.putImageData(img, 0, 0);
  }
  return c;
}

function Slider({ id, label, value, onChange }) {
  return (<div><label className="label" htmlFor={id}>{label}: {value}</label><input id={id} type="range" min="-100" max="100" className="w-full" value={value} onChange={(e) => onChange(+e.target.value)} /></div>);
}

export default function PhotoEditorTool() {
  const [file, setFile] = useState(null);
  const [bmp, setBmp] = useState(null);
  const [st, setSt] = useState(BASE);
  const [format, setFormat] = useState('same');
  const [peek, setPeek] = useState(false);
  const view = useRef(null);
  const { busy, error, run, setError } = useTask();

  useEffect(() => () => bmp?.close?.(), [bmp]);
  const load = (files) => run(async () => { const b = await loadBitmap(files[0]); setBmp(b); setFile(files[0]); setSt(BASE); });
  useEffect(() => {
    if (!bmp || !view.current) return;
    const r = render(bmp, peek ? { ...BASE, rot: st.rot, flipH: st.flipH, flipV: st.flipV } : st, 900), c = view.current;
    c.width = r.width; c.height = r.height; c.getContext('2d').drawImage(r, 0, 0);
  }, [bmp, st, peek]);

  const enhance = () => {
    const c = render(bmp, BASE, 400);
    const sug = autoEnhance(c.getContext('2d').getImageData(0, 0, c.width, c.height).data);
    set({ b: sug.b, c: sug.c, s: sug.s });
  };
  const set = (p) => setSt((s) => ({ ...s, ...p }));
  const save = () => run(async () => {
    if (bmp.width * bmp.height > 64e6) throw new Error('This image is too large for the browser to process safely.');
    const { blob, ext } = await encode(render(bmp, st, 0), format === 'same' ? sourceFormat(file) : format, 0.92);
    await saveResults([{ blob, name: outName(file.name, '-edited', ext) }], 'edited.zip');
  });

  if (!file) return (<div className="space-y-4"><FileDrop accept="image/*" sample="image" title="Choose a photo" onFiles={load} /><Notice error={error} /></div>);

  return (
    <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
      <div className="space-y-4">
        <div className="panel space-y-3">
          <p className="text-sm font-medium">Orientation</p>
          <div className="grid grid-cols-2 gap-2">
            <button className="btn btn-sm" onClick={() => set({ rot: (st.rot + 270) % 360 })}>Rotate left</button>
            <button className="btn btn-sm" onClick={() => set({ rot: (st.rot + 90) % 360 })}>Rotate right</button>
            <button className="btn btn-sm" aria-pressed={st.flipH} onClick={() => set({ flipH: !st.flipH })}>Flip horizontal</button>
            <button className="btn btn-sm" aria-pressed={st.flipV} onClick={() => set({ flipV: !st.flipV })}>Flip vertical</button>
          </div>
        </div>
        <div className="panel space-y-3">
          <p className="text-sm font-medium">Colour</p>
          <Slider id="eb" label="Brightness" value={st.b} onChange={(b) => set({ b })} />
          <Slider id="ec" label="Contrast" value={st.c} onChange={(c) => set({ c })} />
          <Slider id="es" label="Saturation" value={st.s} onChange={(s) => set({ s })} />
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={st.gray} onChange={(e) => set({ gray: e.target.checked })} /> Black and white</label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={st.sepia} onChange={(e) => set({ sepia: e.target.checked })} /> Warm sepia tone</label>
          <button className="btn btn-sm w-full" onClick={enhance}>Auto enhance</button>
          <button type="button" className="btn btn-sm w-full" onPointerDown={() => setPeek(true)} onPointerUp={() => setPeek(false)} onPointerLeave={() => setPeek(false)} onBlur={() => setPeek(false)}>Hold to see the original</button>
          <div className="flex flex-wrap gap-2 pt-1">
            {Object.entries(PRESETS).map(([n, p]) => <button key={n} className="btn btn-sm" onClick={() => setSt({ ...BASE, rot: st.rot, flipH: st.flipH, flipV: st.flipV, ...p })}>{n}</button>)}
          </div>
        </div>
        <div className="panel space-y-3">
          <div><label className="label" htmlFor="ef">Save as</label>
            <select id="ef" className="field" value={format} onChange={(e) => setFormat(e.target.value)}><option value="same">Same as the original</option><option value="jpg">JPG</option><option value="png">PNG</option><option value="webp">WebP</option></select></div>
          <Notice error={error} />
          <div className="flex gap-2">
            <button className="btn" onClick={() => { setFile(null); setBmp(null); setError(''); }}>Other photo</button>
            <button className="btn btn-primary flex-1" disabled={busy} onClick={save}>{busy ? 'Saving...' : 'Download'}</button>
          </div>
        </div>
      </div>
      <div className="mx-auto w-full max-w-[900px]"><canvas ref={view} className="block w-full rounded border border-line" aria-label="Edited preview" /></div>
    </div>
  );
}
