import { useEffect, useState } from 'react';
import { thumbnail } from '@/lib/pdf/engine';

/** Renders page thumbnails one by one so the UI stays responsive on long documents. */
export function useThumbs(pdf, width = 150) {
  const [thumbs, setThumbs] = useState([]);
  useEffect(() => {
    if (!pdf) { setThumbs([]); return; }
    let dead = false;
    (async () => {
      const arr = new Array(pdf.numPages).fill(null);
      setThumbs(arr.slice());
      for (let i = 1; i <= pdf.numPages; i++) {
        if (dead) return;
        try { arr[i - 1] = await thumbnail(pdf, i, width); } catch { arr[i - 1] = ''; }
        if (i % 4 === 0 || i === pdf.numPages) setThumbs(arr.slice());
      }
    })();
    return () => { dead = true; };
  }, [pdf, width]);
  return thumbs;
}
