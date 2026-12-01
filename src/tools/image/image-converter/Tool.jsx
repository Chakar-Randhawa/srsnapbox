'use client';
import { useState } from 'react';
import BatchTool from '@/components/BatchTool';
import { encode, newCanvas, flatten, outName } from '@/lib/image/browser';
import { usePersist } from '@/lib/usePersist';

export default function ImageConverterTool() {
  const [format, setFormat] = usePersist('converter.format', 'png');
  const [quality, setQuality] = usePersist('converter.quality', 90);
  const [bg, setBg] = useState('#ffffff');

  const process = async (file, bmp) => {
    let canvas = newCanvas(bmp.width, bmp.height);
    canvas.getContext('2d').drawImage(bmp, 0, 0);
    if (format === 'jpg') canvas = flatten(canvas, bg);
    const { blob, ext, fellBack } = await encode(canvas, format, quality / 100);
    return { blob, name: outName(file.name, '', ext), w: bmp.width, h: bmp.height, note: fellBack ? 'This browser cannot write WebP, so the file was saved as PNG instead.' : '' };
  };

  return (
    <BatchTool actionLabel="Convert" zipName="converted-images.zip" process={process} options={
      <div className="grid gap-3 sm:grid-cols-3">
        <div><label className="label" htmlFor="tf">Convert to</label>
          <select id="tf" className="field" value={format} onChange={(e) => setFormat(e.target.value)}>
            <option value="png">PNG (lossless, keeps transparency)</option><option value="jpg">JPG (small photos)</option><option value="webp">WebP (small, modern)</option>
          </select></div>
        {format !== 'png' && <div><label className="label" htmlFor="cq">Quality: {quality}</label><input id="cq" type="range" min="50" max="100" className="w-full" value={quality} onChange={(e) => setQuality(+e.target.value)} /></div>}
        {format === 'jpg' && <div><label className="label" htmlFor="bg">Fill transparent areas with</label><input id="bg" type="color" className="field p-1" value={bg} onChange={(e) => setBg(e.target.value)} /></div>}
      </div>} />
  );
}
