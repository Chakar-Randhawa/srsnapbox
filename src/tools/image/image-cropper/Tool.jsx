'use client';
import { useEffect, useRef, useState } from 'react';
import FileDrop from '@/components/FileDrop';
import { loadBitmap, newCanvas, encode, outName, sourceFormat, saveResults } from '@/lib/image/browser';
import { useTask, Notice } from '@/lib/ui';

const RATIOS = { free: 0, '1:1': 1, '4:3': 4 / 3, '3:2': 3 / 2, '16:9': 16 / 9, '3:4': 3 / 4, '2:3': 2 / 3, '9:16': 9 / 16 };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export default function ImageCropperTool() {
  const [file, setFile] = useState(null);
  const [url, setUrl] = useState('');
  const [nat, setNat] = useState(null);
  const [crop, setCrop] = useState(null);
  const [ratioKey, setRatioKey] = useState('free');
  const [format, setFormat] = useState('same');
  const box = useRef(null);
  const drag = useRef(null);
  const { busy, error, run, setError } = useTask();
  useEffect(() => () => url && URL.revokeObjectURL(url), [url]);

  const load = (files) => run(async () => {
    const f = files[0];
    const bmp = await loadBitmap(f);
    setNat({ w: bmp.width, h: bmp.height }); bmp.close?.();
    setFile(f); setUrl(URL.createObjectURL(f)); setCrop(null);
  });

  const A = nat ? nat.w / nat.h : 1;
  const frac = (e) => { const r = box.current.getBoundingClientRect(); return { x: clamp((e.clientX - r.left) / r.width, 0, 1), y: clamp((e.clientY - r.top) / r.height, 0, 1) }; };
  const centered = (ratio) => {
    if (!ratio) return { x: 0.1, y: 0.1, w: 0.8, h: 0.8 };
    let w = 0.8, h = (w * A) / ratio;
    if (h > 0.8) { h = 0.8; w = (h * ratio) / A; }
    return { x: (1 - w) / 2, y: (1 - h) / 2, w, h };
  };
  const down = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = frac(e);
    if (crop && p.x >= crop.x && p.x <= crop.x + crop.w && p.y >= crop.y && p.y <= crop.y + crop.h) drag.current = { mode: 'move', p, crop };
    else drag.current = { mode: 'draw', p };
  };
  const move = (e) => {
    const d = drag.current; if (!d) return;
    const p = frac(e), ratio = RATIOS[ratioKey];
    if (d.mode === 'move') {
      setCrop({ ...d.crop, x: clamp(d.crop.x + p.x - d.p.x, 0, 1 - d.crop.w), y: clamp(d.crop.y + p.y - d.p.y, 0, 1 - d.crop.h) });
      return;
    }
    const dx = p.x - d.p.x, dy = p.y - d.p.y, sx = dx >= 0 ? 1 : -1, sy = dy >= 0 ? 1 : -1;
    let w = Math.abs(dx), h = Math.abs(dy);
    if (ratio) {
      h = (w * A) / ratio;
      const maxW = sx > 0 ? 1 - d.p.x : d.p.x, maxH = sy > 0 ? 1 - d.p.y : d.p.y;
      if (w > maxW) { w = maxW; h = (w * A) / ratio; }
      if (h > maxH) { h = maxH; w = (h * ratio) / A; }
    }
    setCrop({ x: sx > 0 ? d.p.x : d.p.x - w, y: sy > 0 ? d.p.y : d.p.y - h, w, h });
  };
  const handleDown = (e, h) => {
    e.stopPropagation();
    box.current.setPointerCapture(e.pointerId);
    drag.current = { mode: 'draw', p: { x: h.includes('l') ? crop.x + crop.w : crop.x, y: h.includes('t') ? crop.y + crop.h : crop.y } };
  };
  const setSize = (which, value) => {
    if (!crop || !nat) return;
    const ratio = RATIOS[ratioKey], v = Math.max(1, +value || 1);
    let w = which === 'w' ? v / nat.w : crop.w, h = which === 'h' ? v / nat.h : crop.h;
    if (ratio) { if (which === 'w') h = (w * A) / ratio; else w = (h * ratio) / A; }
    if (crop.x + w > 1) { w = 1 - crop.x; if (ratio) h = (w * A) / ratio; }
    if (crop.y + h > 1) { h = 1 - crop.y; if (ratio) w = (h * ratio) / A; }
    setCrop({ ...crop, w, h });
  };
  const up = () => { drag.current = null; setCrop((c) => (c && (c.w < 0.01 || c.h < 0.01) ? null : c)); };

  const px = crop && nat ? { x: Math.round(crop.x * nat.w), y: Math.round(crop.y * nat.h), w: Math.max(1, Math.round(crop.w * nat.w)), h: Math.max(1, Math.round(crop.h * nat.h)) } : null;

  const save = () => run(async () => {
    if (!px) throw new Error('Drag on the picture to choose the area to keep.');
    const bmp = await loadBitmap(file);
    const c = newCanvas(px.w, px.h);
    c.getContext('2d').drawImage(bmp, px.x, px.y, px.w, px.h, 0, 0, px.w, px.h);
    bmp.close?.();
    const { blob, ext } = await encode(c, format === 'same' ? sourceFormat(file) : format, 0.92);
    await saveResults([{ blob, name: outName(file.name, '-cropped', ext) }], 'cropped.zip');
  });

  if (!file) return (<div className="space-y-4"><FileDrop accept="image/*" sample="image" title="Choose an image" onFiles={load} /><Notice error={error} /></div>);

  return (
    <div className="space-y-4">
      <div className="panel grid gap-3 sm:grid-cols-4">
        <div><label className="label" htmlFor="ra">Shape</label>
          <select id="ra" className="field" value={ratioKey} onChange={(e) => { setRatioKey(e.target.value); setCrop(centered(RATIOS[e.target.value])); }}>
            {Object.keys(RATIOS).map((k) => <option key={k} value={k}>{k === 'free' ? 'Free' : k}</option>)}
          </select></div>
        <div><label className="label" htmlFor="of">Save as</label>
          <select id="of" className="field" value={format} onChange={(e) => setFormat(e.target.value)}><option value="same">Same as the original</option><option value="jpg">JPG</option><option value="png">PNG</option><option value="webp">WebP</option></select></div>
        <div className="flex items-end gap-2 text-sm text-muted">
          {px ? (<>
            <div><label className="label" htmlFor="cw">Width px</label><input id="cw" type="number" min="1" className="field min-h-[36px] w-24" value={px.w} onChange={(e) => setSize('w', e.target.value)} /></div>
            <div><label className="label" htmlFor="ch">Height px</label><input id="ch" type="number" min="1" className="field min-h-[36px] w-24" value={px.h} onChange={(e) => setSize('h', e.target.value)} /></div>
          </>) : `Original ${nat.w} x ${nat.h} px`}
        </div>
        <div className="flex items-end gap-2">
          <button className="btn btn-sm" onClick={() => setCrop(null)}>Reset</button>
          <button className="btn btn-sm" onClick={() => { setFile(null); setUrl(''); setError(''); }}>Other image</button>
        </div>
      </div>
      <p className="text-sm text-muted">Drag on the picture to draw the area to keep. Drag inside the box to move it, or pull a corner to resize it. You can also type an exact width or height.</p>
      <div className="mx-auto max-w-[900px]">
        <div ref={box} className="relative select-none overflow-hidden rounded border border-line" style={{ touchAction: 'none', cursor: 'crosshair' }}
             onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt="Image to crop" className="block w-full" draggable={false} />
          {crop && <div className="absolute border-2 border-white" style={{ left: `${crop.x * 100}%`, top: `${crop.y * 100}%`, width: `${crop.w * 100}%`, height: `${crop.h * 100}%`, boxShadow: '0 0 0 9999px rgba(0,0,0,.5)', cursor: 'move' }} />}
          {crop && ['tl', 'tr', 'bl', 'br'].map((h) => (
            <span key={h} onPointerDown={(e) => handleDown(e, h)} className="absolute h-5 w-5 rounded-sm border-2 border-white bg-accent"
                  style={{ left: `${(h.includes('l') ? crop.x : crop.x + crop.w) * 100}%`, top: `${(h.includes('t') ? crop.y : crop.y + crop.h) * 100}%`, transform: 'translate(-50%, -50%)', cursor: h === 'tl' || h === 'br' ? 'nwse-resize' : 'nesw-resize', touchAction: 'none' }} />
          ))}
        </div>
      </div>
      <Notice error={error} />
      <button className="btn btn-primary" disabled={busy} onClick={save}>{busy ? 'Cropping...' : 'Crop and download'}</button>
    </div>
  );
}
