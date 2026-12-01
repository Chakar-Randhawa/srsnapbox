'use client';
import { useState } from 'react';
import BatchTool from '@/components/BatchTool';
import { encode, resizeCanvas, outName, sourceFormat } from '@/lib/image/browser';
import { fitWithin } from '@/lib/image/pure';
import { usePersist } from '@/lib/usePersist';

const PRESETS = [
  ['Web, full width: 1920 px wide', 1920, ''], ['Blog image: 1200 px wide', 1200, ''], ['Email: 600 px wide', 600, ''],
  ['Social post: fit 1080 x 1350', 1080, 1350], ['Story or reel: fit 1080 x 1920', 1080, 1920], ['Profile picture: fit 512 x 512', 512, 512],
  ['Thumbnail: fit 300 x 300', 300, 300], ['Full HD: fit 1920 x 1080', 1920, 1080], ['4K: fit 3840 x 2160', 3840, 2160],
];

export default function ImageResizerTool() {
  const [mode, setMode] = useState('fit');
  const [width, setWidth] = useState('1200');
  const [height, setHeight] = useState('');
  const [percent, setPercent] = useState(50);
  const [upscale, setUpscale] = useState(false);
  const [format, setFormat] = usePersist('resizer.format', 'same');
  const [quality, setQuality] = usePersist('resizer.quality', 88);

  const process = async (file, bmp) => {
    let w, h;
    const W = Math.round(+width) || 0, H = Math.round(+height) || 0;
    if (mode === 'percent') { w = Math.max(1, Math.round((bmp.width * percent) / 100)); h = Math.max(1, Math.round((bmp.height * percent) / 100)); }
    else if (mode === 'exact') {
      if (!W || !H) throw new Error('Enter both a width and a height for an exact size.');
      w = W; h = H;
    } else {
      if (!W && !H) throw new Error('Enter a width, a height, or both.');
      ({ w, h } = fitWithin(bmp.width, bmp.height, W, H, upscale));
    }
    if (w > 12000 || h > 12000 || w * h > 64e6) throw new Error('That size is too large for a browser to handle safely. Choose a smaller size.');
    const fmt = format === 'same' ? sourceFormat(file) : format;
    const { blob, ext } = await encode(resizeCanvas(bmp, w, h), fmt, quality / 100);
    return { blob, name: outName(file.name, `-${w}x${h}`, ext), w, h };
  };

  return (
    <BatchTool actionLabel="Resize" zipName="resized-images.zip" process={process} options={
      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="sm:col-span-3"><label className="label" htmlFor="pr">Quick presets</label>
            <select id="pr" className="field" defaultValue="" onChange={(e) => { const p = PRESETS[+e.target.value]; if (p) { setMode('fit'); setWidth(String(p[1])); setHeight(String(p[2])); } e.target.value = ''; }}>
              <option value="">Choose a preset to fill in the size...</option>
              {PRESETS.map((p, i) => <option key={p[0]} value={i}>{p[0]}</option>)}
            </select></div>
          <div><label className="label" htmlFor="md">How to resize</label>
            <select id="md" className="field" value={mode} onChange={(e) => setMode(e.target.value)}>
              <option value="fit">Fit within (keep proportions)</option><option value="exact">Exact width and height</option><option value="percent">By percentage</option>
            </select></div>
          {mode !== 'percent' ? (<>
            <div><label className="label" htmlFor="w">Width (px)</label><input id="w" type="number" min="1" className="field" value={width} onChange={(e) => setWidth(e.target.value)} placeholder="Auto" /></div>
            <div><label className="label" htmlFor="h">Height (px)</label><input id="h" type="number" min="1" className="field" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="Auto" /></div>
          </>) : (
            <div className="sm:col-span-2"><label className="label" htmlFor="p">Scale: {percent}%</label><input id="p" type="range" min="5" max="300" className="w-full" value={percent} onChange={(e) => setPercent(+e.target.value)} /></div>
          )}
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <div><label className="label" htmlFor="fm">Save as</label>
            <select id="fm" className="field" value={format} onChange={(e) => setFormat(e.target.value)}>
              <option value="same">Same as the original</option><option value="jpg">JPG</option><option value="png">PNG</option><option value="webp">WebP</option>
            </select></div>
          <div><label className="label" htmlFor="qq">JPG/WebP quality: {quality}</label><input id="qq" type="range" min="50" max="100" className="w-full" value={quality} onChange={(e) => setQuality(+e.target.value)} /></div>
          {mode === 'fit' && <label className="flex items-end gap-2 pb-3 text-sm"><input type="checkbox" checked={upscale} onChange={(e) => setUpscale(e.target.checked)} /> Allow enlarging small images</label>}
        </div>
        {mode === 'fit' && <p className="text-xs text-muted">Leave one box empty to set only a width or only a height. The picture is never stretched.</p>}
      </div>} />
  );
}
