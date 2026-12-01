'use client';
import { useState } from 'react';
import BatchTool from '@/components/BatchTool';
import { encode, resizeCanvas, outName } from '@/lib/image/browser';
import { fitWithin } from '@/lib/image/pure';
import { usePersist } from '@/lib/usePersist';

export default function ImageCompressorTool() {
  const [format, setFormat] = usePersist('compressor.format', 'jpg');
  const [quality, setQuality] = usePersist('compressor.quality', 75);
  const [maxDim, setMaxDim] = usePersist('compressor.maxDim', 0);
  const [targetKB, setTargetKB] = useState('');

  const process = async (file, bmp) => {
    const base = fitWithin(bmp.width, bmp.height, maxDim, maxDim);
    const attempt = async (q, k) => {
      const w = Math.max(1, Math.round(base.w * k)), h = Math.max(1, Math.round(base.h * k));
      return { ...(await encode(resizeCanvas(bmp, w, h), format, q / 100)), w, h, q };
    };
    const notes = [];
    let r;
    const target = Number(targetKB) > 0 ? Number(targetKB) * 1024 : 0;
    if (!target) r = await attempt(quality, 1);
    else {
      // Find the highest quality that fits; if even the lowest does not, shrink the picture and try again.
      let k = 1, found = null;
      for (let round = 0; round < 8 && !found; round++) {
        const lowest = await attempt(35, k);
        if (lowest.blob.size > target) { k *= 0.85; r = lowest; continue; }
        found = lowest;
        let lo = 35, hi = 95;
        while (hi - lo > 3) {
          const mid = Math.round((lo + hi) / 2), t = await attempt(mid, k);
          if (t.blob.size <= target) { found = t; lo = mid; } else hi = mid;
        }
      }
      if (found) { r = found; notes.push(`Quality ${found.q}${found.w < base.w ? `, scaled to ${found.w} px wide` : ''} to fit ${targetKB} KB.`); }
      else notes.push(`Could not get below ${targetKB} KB. This is the smallest the tool could make.`);
    }
    if (r.fellBack) notes.push('This browser cannot write WebP, so the file was saved as PNG instead.');
    if (!target && r.blob.size >= file.size && r.w === bmp.width) notes.push('Not smaller than the original. Keep the original, or lower the quality.');
    return { blob: r.blob, name: outName(file.name, '-compressed', r.ext), w: r.w, h: r.h, note: notes.join(' ') };
  };

  return (
    <BatchTool actionLabel="Compress" zipName="compressed-images.zip" process={process} options={
      <div className="grid gap-3 sm:grid-cols-4">
        <div><label className="label" htmlFor="f">Output format</label>
          <select id="f" className="field" value={format} onChange={(e) => setFormat(e.target.value)}>
            <option value="jpg">JPG (works everywhere)</option><option value="webp">WebP (smaller)</option>
          </select></div>
        <div><label className="label" htmlFor="q">Quality: {quality}</label>
          <input id="q" type="range" min="30" max="95" className="w-full" value={quality} disabled={!!targetKB} onChange={(e) => setQuality(+e.target.value)} />
          <p className="text-xs text-muted">{targetKB ? 'Chosen automatically to fit the target.' : '70 to 80 is the usual sweet spot.'}</p></div>
        <div><label className="label" htmlFor="m">Longest side</label>
          <select id="m" className="field" value={maxDim} onChange={(e) => setMaxDim(+e.target.value)}>
            <option value="0">Keep original size</option><option value="3840">Up to 3840 px</option><option value="2560">Up to 2560 px</option>
            <option value="1920">Up to 1920 px</option><option value="1280">Up to 1280 px</option><option value="1024">Up to 1024 px</option>
          </select></div>
        <div><label className="label" htmlFor="t">Target size in KB (optional)</label>
          <input id="t" type="number" min="10" className="field" placeholder="For example 200" value={targetKB} onChange={(e) => setTargetKB(e.target.value)} />
          <p className="text-xs text-muted">Each image is squeezed to fit, best quality first.</p></div>
      </div>} />
  );
}
