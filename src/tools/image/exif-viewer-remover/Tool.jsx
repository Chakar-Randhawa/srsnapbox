'use client';
import { useEffect, useState } from 'react';
import FileDrop from '@/components/FileDrop';
import { readFile, formatBytes } from '@/lib/pdf/engine';
import { parseExif } from '@/lib/image/pure';
import { loadBitmap, newCanvas, encode, outName, sourceFormat, saveResults } from '@/lib/image/browser';
import { useTask, Notice } from '@/lib/ui';

const expo = (t) => (t >= 1 ? `${t} s` : `1/${Math.round(1 / t)} s`);

function rows(x) {
  const r = [];
  const add = (k, v) => { if (v !== undefined && v !== null && v !== '') r.push([k, String(v)]); };
  add('Camera', [x.make, x.model].filter(Boolean).join(' '));
  add('Lens', x.lens);
  add('Taken', x.dateTimeOriginal || x.dateTime);
  add('Exposure', x.exposureTime ? expo(x.exposureTime) : '');
  add('Aperture', x.fNumber ? `f/${+x.fNumber.toFixed(1)}` : '');
  add('ISO', x.iso);
  add('Focal length', x.focalLength ? `${Math.round(x.focalLength)} mm` : '');
  add('Software', x.software);
  add('Orientation flag', x.orientation);
  return r;
}

export default function ExifTool() {
  const [file, setFile] = useState(null);
  const [url, setUrl] = useState('');
  const [exif, setExif] = useState(undefined); // undefined: not read, null: none found
  const [isJpeg, setIsJpeg] = useState(true);
  const [clean, setClean] = useState(null);
  const { busy, error, run, setError } = useTask();
  useEffect(() => () => url && URL.revokeObjectURL(url), [url]);

  const load = (files) => run(async () => {
    const f = files[0], bytes = await readFile(f);
    const jpeg = bytes[0] === 0xff && bytes[1] === 0xd8;
    setIsJpeg(jpeg); setExif(jpeg ? parseExif(bytes) : null); setClean(null);
    setFile(f); setUrl(URL.createObjectURL(f));
  });

  const strip = () => run(async () => {
    const bmp = await loadBitmap(file);
    const c = newCanvas(bmp.width, bmp.height);
    c.getContext('2d').drawImage(bmp, 0, 0); bmp.close?.();
    const { blob, ext } = await encode(c, sourceFormat(file), 0.95);
    setClean({ blob, ext, name: outName(file.name, '-clean', ext) });
  });

  if (!file) return (<div className="space-y-4"><FileDrop accept="image/*" sample="image" title="Choose a photo" onFiles={load} /><Notice error={error} /></div>);

  const list = exif ? rows(exif) : [];
  return (
    <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
      <div className="space-y-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={url} alt="Selected photo" className="w-full rounded border border-line" />
        <p className="text-sm"><span className="font-medium break-all">{file.name}</span> <span className="text-muted">({formatBytes(file.size)})</span></p>
        <button className="btn btn-sm" onClick={() => { setFile(null); setUrl(''); setExif(undefined); setClean(null); setError(''); }}>Choose another photo</button>
      </div>
      <div className="space-y-4">
        <div className="panel space-y-3">
          <h2 className="font-semibold">What this photo reveals</h2>
          {!isJpeg && <Notice tone="info">The viewer reads JPEG photos, where cameras store their details. This file is not a JPEG, so nothing can be shown, but saving a clean copy still removes any hidden data it carries.</Notice>}
          {isJpeg && !exif && <Notice tone="info">No camera data was found in this JPEG. It may already have been cleaned.</Notice>}
          {exif?.gps && (
            <div className="rounded-md border border-danger/30 bg-danger/10 p-3 text-sm">
              <p className="font-medium text-danger">This photo contains a GPS location.</p>
              <p className="mt-1">Latitude {exif.gps.lat.toFixed(5)}, longitude {exif.gps.lon.toFixed(5)}{exif.gps.altitude ? `, altitude ${Math.round(exif.gps.altitude)} m` : ''}.</p>
              <a className="mt-1 inline-block text-accent underline" target="_blank" rel="noopener noreferrer" href={`https://www.openstreetmap.org/?mlat=${exif.gps.lat}&mlon=${exif.gps.lon}#map=15/${exif.gps.lat}/${exif.gps.lon}`}>Show this place on a map (opens OpenStreetMap)</a>
            </div>
          )}
          {list.length > 0 && (
            <dl className="divide-y divide-line text-sm">
              {list.map(([k, v]) => (<div key={k} className="flex justify-between gap-4 py-2"><dt className="text-muted">{k}</dt><dd className="text-right">{v}</dd></div>))}
            </dl>
          )}
          {exif && !exif.gps && <p className="text-sm text-muted">No GPS location was found.</p>}
        </div>
        <div className="panel space-y-3">
          <h2 className="font-semibold">Remove it</h2>
          <p className="text-sm text-muted">The photo is redrawn and saved again, which leaves behind only the picture. Rotation is applied so it still faces the right way. Saving as JPEG recompresses it once at high quality.</p>
          <Notice error={error} />
          <div className="flex flex-wrap gap-2">
            <button className="btn btn-primary" disabled={busy} onClick={strip}>{busy ? 'Cleaning...' : 'Create clean copy'}</button>
            {clean && <button className="btn" onClick={() => saveResults([clean], 'clean.zip')}>Download {clean.name}</button>}
          </div>
          {clean && <p className="text-sm text-muted">Clean copy: {formatBytes(clean.blob.size)}. All camera and location data has been left out.</p>}
        </div>
      </div>
    </div>
  );
}
