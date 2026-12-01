'use client';
import { useEffect, useRef, useState } from 'react';
import FileDrop from '@/components/FileDrop';
import { loadBitmap, newCanvas, resizeCanvas, flatten, copyText } from '@/lib/image/browser';
import { canvasToBlob, blobBytes, zipAndDownload } from '@/lib/pdf/engine';
import { buildIco } from '@/lib/image/pure';
import { useTask, Notice } from '@/lib/ui';

function roundedPath(x, w, r) {
  x.beginPath();
  x.moveTo(r, 0); x.arcTo(w, 0, w, w, r); x.arcTo(w, w, 0, w, r); x.arcTo(0, w, 0, 0, r); x.arcTo(0, 0, w, 0, r); x.closePath();
}

function drawIcon(bmp, size, o) {
  const c = newCanvas(size, size), x = c.getContext('2d');
  const r = (o.round / 100) * size;
  if (r > 0) { roundedPath(x, size, r); x.save(); x.clip(); } else x.save();
  if (o.bg !== 'transparent') { x.fillStyle = o.bg; x.fillRect(0, 0, size, size); }
  const pad = (o.pad / 100) * size, box = size - pad * 2;
  const k = o.fit === 'cover' ? Math.max(box / bmp.width, box / bmp.height) : Math.min(box / bmp.width, box / bmp.height);
  const w = Math.max(1, Math.round(bmp.width * k)), h = Math.max(1, Math.round(bmp.height * k));
  const scaled = resizeCanvas(bmp, w, h);
  x.beginPath(); x.rect(pad, pad, box, box); x.clip();
  x.drawImage(scaled, (size - w) / 2, (size - h) / 2);
  x.restore();
  return c;
}

export default function FaviconTool() {
  const [file, setFile] = useState(null);
  const [bmp, setBmp] = useState(null);
  const [o, setO] = useState({ fit: 'contain', pad: 8, round: 0, bg: 'transparent', name: 'My site' });
  const [bgOn, setBgOn] = useState(false);
  const [bgColor, setBgColor] = useState('#ffffff');
  const [copied, setCopied] = useState(false);
  const previews = useRef({});
  const { busy, error, run, setError } = useTask();
  const opts = { ...o, bg: bgOn ? bgColor : 'transparent' };

  useEffect(() => () => bmp?.close?.(), [bmp]);
  const load = (files) => run(async () => { const b = await loadBitmap(files[0]); setBmp(b); setFile(files[0]); });
  useEffect(() => {
    if (!bmp) return;
    [16, 32, 64, 180].forEach((s) => { const el = previews.current[s]; if (el) { el.width = el.height = s; el.getContext('2d').drawImage(drawIcon(bmp, s, opts), 0, 0); } });
  });

  const build = () => run(async () => {
    const png = async (s, flat) => { let c = drawIcon(bmp, s, opts); if (flat && !bgOn) c = flatten(c, '#ffffff'); return blobBytes(await canvasToBlob(c, 'image/png')); };
    const p16 = await png(16), p32 = await png(32), p48 = await png(48), p180 = await png(180, true), p192 = await png(192), p512 = await png(512);
    const manifest = JSON.stringify({ name: o.name, short_name: o.name, icons: [{ src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' }, { src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' }], display: 'standalone' }, null, 2);
    await zipAndDownload([
      { name: 'favicon.ico', data: buildIco([{ size: 16, bytes: p16 }, { size: 32, bytes: p32 }, { size: 48, bytes: p48 }]) },
      { name: 'favicon-16x16.png', data: p16 }, { name: 'favicon-32x32.png', data: p32 },
      { name: 'apple-touch-icon.png', data: p180 }, { name: 'android-chrome-192x192.png', data: p192 }, { name: 'android-chrome-512x512.png', data: p512 },
      { name: 'site.webmanifest', data: manifest },
    ], 'favicons.zip');
  });

  const snippet = `<link rel="icon" href="/favicon.ico" sizes="48x48">\n<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">\n<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n<link rel="manifest" href="/site.webmanifest">`;

  if (!file) return (<div className="space-y-4"><FileDrop accept="image/*" sample="image" title="Choose a logo or image" hint="A square image, at least 512 x 512 px, gives the best result." onFiles={load} /><Notice error={error} /></div>);

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
      <div className="space-y-4">
        <div className="panel grid gap-3 sm:grid-cols-2">
          <div><label className="label" htmlFor="ft">Fit</label>
            <select id="ft" className="field" value={o.fit} onChange={(e) => setO({ ...o, fit: e.target.value })}><option value="contain">Show the whole image</option><option value="cover">Fill the square (crops the edges)</option></select></div>
          <div><label className="label" htmlFor="fn">Site name (for the web manifest)</label><input id="fn" className="field" value={o.name} onChange={(e) => setO({ ...o, name: e.target.value })} /></div>
          <div><label className="label" htmlFor="fp">Padding: {o.pad}%</label><input id="fp" type="range" min="0" max="25" className="w-full" value={o.pad} onChange={(e) => setO({ ...o, pad: +e.target.value })} /></div>
          <div><label className="label" htmlFor="fr">Rounded corners: {o.round}%</label><input id="fr" type="range" min="0" max="50" className="w-full" value={o.round} onChange={(e) => setO({ ...o, round: +e.target.value })} /></div>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={bgOn} onChange={(e) => setBgOn(e.target.checked)} /> Solid background</label>
          {bgOn && <input aria-label="Background colour" type="color" className="field p-1" value={bgColor} onChange={(e) => setBgColor(e.target.value)} />}
        </div>
        <div className="panel space-y-2">
          <p className="text-sm font-medium">HTML to paste into your page head</p>
          <pre className="overflow-x-auto rounded bg-mist p-3 text-xs">{snippet}</pre>
          <button className="btn btn-sm" onClick={async () => { if (await copyText(snippet)) { setCopied(true); setTimeout(() => setCopied(false), 1500); } }}>{copied ? 'Copied' : 'Copy HTML'}</button>
          <p className="text-xs text-muted">Put the downloaded files in the root folder of your site so the paths above work.</p>
        </div>
        <Notice error={error} />
        <div className="flex gap-2">
          <button className="btn" onClick={() => { setFile(null); setBmp(null); setError(''); }}>Other image</button>
          <button className="btn btn-primary" disabled={busy} onClick={build}>{busy ? 'Building...' : 'Download favicon pack (ZIP)'}</button>
        </div>
      </div>
      <aside className="panel h-fit space-y-3">
        <p className="text-sm font-medium">Preview</p>
        <div className="flex flex-wrap items-end gap-4 rounded bg-mist p-4">
          {[16, 32, 64, 180].map((s) => (<figure key={s} className="text-center"><canvas ref={(el) => { previews.current[s] = el; }} style={{ width: Math.min(s, 96) }} /><figcaption className="mt-1 text-xs text-muted">{s} px</figcaption></figure>))}
        </div>
        <p className="text-xs text-muted">The pack holds favicon.ico (16, 32 and 48 px), PNGs, an Apple touch icon, two Android icons and a web manifest.</p>
      </aside>
    </div>
  );
}
