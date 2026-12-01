'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import ToolIcon from './ToolIcon';
import { setHandoff } from '@/lib/handoff';
import { formatBytes } from '@/lib/pdf/engine';

const PREFER = {
  pdf: ['compress', 'merge', 'sign', 'split', 'stamp', 'redact', 'organize', 'metadata', 'pdf-to-image'],
  image: ['image-compressor', 'image-resizer', 'image-converter', 'image-cropper', 'image-to-pdf', 'photo-editor', 'exif-viewer-remover', 'blur-pixelate-image'],
};

/** Small messages at the bottom left, and "continue with this file" shortcuts after a download. */
export default function ToastHost({ nav }) {
  const [items, setItems] = useState([]);
  const pathname = usePathname();
  const router = useRouter();
  const id = useRef(0);
  const all = nav.flatMap((c) => c.tools);

  useEffect(() => {
    const add = (t, ms) => {
      const n = ++id.current;
      setItems((cur) => [...cur.slice(-2), { ...t, id: n }]);
      setTimeout(() => setItems((cur) => cur.filter((x) => x.id !== n)), ms);
    };
    const onToast = (e) => add({ text: e.detail.text, kind: e.detail.kind }, 3200);
    const onDownload = (e) => {
      const { blob, name } = e.detail;
      const kind = blob.type === 'application/pdf' ? 'pdf' : /^image\/(png|jpeg|webp)$/.test(blob.type) ? 'image' : null;
      const chips = kind ? PREFER[kind].map((s) => all.find((t) => t.slug === s)).filter((t) => t && t.href !== window.location.pathname).slice(0, 4) : [];
      add({ text: `Downloaded ${name} (${formatBytes(blob.size)})`, kind: 'success', chips, blob, name }, chips.length ? 9000 : 3600);
    };
    window.addEventListener('snap:toast', onToast); window.addEventListener('snap:download', onDownload);
    return () => { window.removeEventListener('snap:toast', onToast); window.removeEventListener('snap:download', onDownload); };
  }, [all.length]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => setItems([]), [pathname]);

  const go = (t, item) => { setHandoff(new File([item.blob], item.name, { type: item.blob.type })); setItems([]); router.push(t.href); };

  return (
    <div className="pointer-events-none fixed bottom-4 left-4 z-[85] flex w-[min(380px,calc(100vw-2rem))] flex-col gap-2" role="status" aria-live="polite">
      {items.map((t) => (
        <div key={t.id} className="pointer-events-auto animate-toast rounded-2xl border border-line bg-surface p-4 shadow-lift">
          <div className="flex items-start gap-3">
            <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${t.kind === 'success' ? 'bg-accent text-onaccent' : 'bg-mist text-ink'}`}><ToolIcon name="check" className="h-4 w-4" /></span>
            <p className="min-w-0 flex-1 break-words text-sm font-semibold">{t.text}</p>
            <button type="button" aria-label="Dismiss" onClick={() => setItems((c) => c.filter((x) => x.id !== t.id))} className="text-muted hover:text-ink"><ToolIcon name="close" className="h-4 w-4" /></button>
          </div>
          {t.chips?.length > 0 && (
            <div className="mt-3 border-t border-line pt-3">
              <p className="mb-2 text-xs font-semibold text-muted">Keep going with this file</p>
              <div className="flex flex-wrap gap-2">
                {t.chips.map((c) => (<button key={c.href} type="button" onClick={() => go(c, t)} className={`theme-${c.category} flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-semibold transition hover:border-accent hover:text-accent-dark`}><ToolIcon name={c.icon} className="h-3.5 w-3.5 text-accent" />{c.title}</button>))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
