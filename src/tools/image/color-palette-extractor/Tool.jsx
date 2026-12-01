'use client';
import { useEffect, useState } from 'react';
import FileDrop from '@/components/FileDrop';
import { loadBitmap, newCanvas, resizeCanvas, copyText } from '@/lib/image/browser';
import { downloadBlob } from '@/lib/pdf/engine';
import { extractPalette, textOn } from '@/lib/image/pure';
import { useTask, Notice } from '@/lib/ui';

export default function PaletteTool() {
  const [url, setUrl] = useState('');
  const [data, setData] = useState(null);
  const [count, setCount] = useState(6);
  const [copied, setCopied] = useState('');
  const { error, run, setError } = useTask();
  useEffect(() => () => url && URL.revokeObjectURL(url), [url]);

  const load = (files) => run(async () => {
    const bmp = await loadBitmap(files[0]);
    const k = Math.min(1, 220 / Math.max(bmp.width, bmp.height));
    const c = resizeCanvas(bmp, Math.max(1, Math.round(bmp.width * k)), Math.max(1, Math.round(bmp.height * k)));
    bmp.close?.();
    setData(c.getContext('2d').getImageData(0, 0, c.width, c.height).data);
    setUrl(URL.createObjectURL(files[0]));
  });

  const palette = data ? extractPalette(data, count) : [];
  const copy = async (text, label) => { if (await copyText(text)) { setCopied(label); setTimeout(() => setCopied(''), 1500); } };
  const savePng = () => {
    const w = 170, c = newCanvas(w * palette.length, 220), x = c.getContext('2d');
    palette.forEach((p, i) => {
      x.fillStyle = p.hex; x.fillRect(i * w, 0, w, 160);
      x.fillStyle = '#ffffff'; x.fillRect(i * w, 160, w, 60);
      x.fillStyle = '#1D2733'; x.font = 'bold 20px system-ui, sans-serif'; x.fillText(p.hex, i * w + 12, 192);
      x.fillStyle = '#5B6776'; x.font = '14px system-ui, sans-serif'; x.fillText(`${Math.round(p.share * 100)}%`, i * w + 12, 211);
    });
    c.toBlob((b) => b && downloadBlob(b, 'palette.png'), 'image/png');
  };
  const css = palette.map((p, i) => `  --color-${i + 1}: ${p.hex};`).join('\n');

  if (!url) return (<div className="space-y-4"><FileDrop accept="image/*" sample="image" title="Choose an image" onFiles={load} /><Notice error={error} /></div>);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-[280px_1fr]">
        <div className="space-y-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt="Source image" className="w-full rounded border border-line" />
          <div><label className="label" htmlFor="pc">Number of colours: {count}</label><input id="pc" type="range" min="3" max="10" className="w-full" value={count} onChange={(e) => setCount(+e.target.value)} /></div>
          <button className="btn btn-sm" onClick={() => { setUrl(''); setData(null); setError(''); }}>Choose another image</button>
        </div>
        <div className="space-y-3">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {palette.map((p) => (
              <li key={p.hex}>
                <button type="button" onClick={() => copy(p.hex, p.hex)} className="block w-full overflow-hidden rounded-md border border-line text-left hover:border-accent" aria-label={`Copy ${p.hex}`}>
                  <span className="flex h-20 items-end p-2 text-xs font-medium" style={{ background: p.hex, color: textOn(p.rgb) }}>{copied === p.hex ? 'Copied' : 'Click to copy'}</span>
                  <span className="block px-2 py-2 text-sm"><span className="font-semibold">{p.hex}</span><span className="block text-xs text-muted">rgb({p.rgb.join(', ')}), {Math.round(p.share * 100)}%</span></span>
                </button>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2">
            <button className="btn btn-sm" onClick={() => copy(palette.map((p) => p.hex).join(', '), 'all')}>{copied === 'all' ? 'Copied' : 'Copy all HEX codes'}</button>
            <button className="btn btn-sm" onClick={savePng}>Download palette as PNG</button>
            <button className="btn btn-sm" onClick={() => copy(`:root {\n${css}\n}`, 'css')}>{copied === 'css' ? 'Copied' : 'Copy as CSS variables'}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
