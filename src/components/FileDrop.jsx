'use client';
import { useEffect, useRef, useState } from 'react';
import ToolIcon from './ToolIcon';
import { acceptsFile } from '@/lib/files';
import { takeHandoff } from '@/lib/handoff';
import { toast } from '@/lib/notify';

const active = []; // drop zones that currently accept files dropped or pasted anywhere on the page

export default function FileDrop({ accept, multiple = false, onFiles, title = 'Choose a file', hint, compact = false, maxSizeMB = 250, sample }) {
  const input = useRef(null);
  const [over, setOver] = useState(false);
  const [pageDrag, setPageDrag] = useState(false);
  const [msg, setMsg] = useState('');
  const take = (list) => {
    const files = [...list];
    const typeOk = files.filter((f) => acceptsFile(accept, f));
    const good = typeOk.filter((f) => f.size <= maxSizeMB * 1048576);
    const notes = [];
    if (typeOk.length < files.length) notes.push(`${files.length - typeOk.length} file(s) skipped because the type is not supported.`);
    if (good.length < typeOk.length) notes.push(`${typeOk.length - good.length} file(s) skipped because they are larger than ${maxSizeMB} MB, which is too much for a browser tab to handle safely.`);
    setMsg(notes.join(' '));
    if (good.length) onFiles(multiple ? good : good.slice(0, 1));
  };
  const takeRef = useRef(take); takeRef.current = take;

  // A file sent here from the previous tool.
  useEffect(() => {
    if (compact) return;
    const f = takeHandoff(accept);
    if (f) { toast(`Loaded ${f.name} from your previous step`, 'success'); takeRef.current([f]); }
  }, [accept, compact]);

  // Drop anywhere on the page, and paste with Ctrl+V.
  useEffect(() => {
    if (compact) return;
    const me = { take: (l) => takeRef.current(l) };
    active.push(me);
    const isMine = () => active[active.length - 1] === me;
    const hasFiles = (e) => [...(e.dataTransfer?.types || [])].includes('Files');
    const enter = (e) => { if (isMine() && hasFiles(e)) setPageDrag(true); };
    const leave = (e) => { if (!e.relatedTarget) setPageDrag(false); };
    const overW = (e) => { if (isMine() && hasFiles(e)) e.preventDefault(); };
    const drop = (e) => { setPageDrag(false); if (isMine() && hasFiles(e)) { e.preventDefault(); me.take(e.dataTransfer.files); } };
    const paste = (e) => {
      const t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      if (isMine() && e.clipboardData?.files?.length) { e.preventDefault(); me.take(e.clipboardData.files); }
    };
    window.addEventListener('dragenter', enter); window.addEventListener('dragleave', leave); window.addEventListener('dragover', overW);
    window.addEventListener('drop', drop); window.addEventListener('paste', paste);
    return () => {
      active.splice(active.indexOf(me), 1);
      window.removeEventListener('dragenter', enter); window.removeEventListener('dragleave', leave); window.removeEventListener('dragover', overW);
      window.removeEventListener('drop', drop); window.removeEventListener('paste', paste);
    };
  }, [compact]);

  const useSample = async () => {
    try { const m = await import('@/lib/samples'); take([await (sample === 'pdf' ? m.samplePdf() : m.sampleImage())]); }
    catch { setMsg('The sample file could not be created in this browser.'); }
  };

  return (
    <div>
      <div
        className={`drop ${over ? 'drop-over' : ''} ${compact ? 'drop-compact' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); e.stopPropagation(); setOver(false); setPageDrag(false); take(e.dataTransfer.files); }}
      >
        <span className="corner tl" /><span className="corner tr" /><span className="corner bl" /><span className="corner br" />
        <input ref={input} type="file" hidden accept={accept} multiple={multiple} onChange={(e) => { take(e.target.files); e.target.value = ''; }} />
        {!compact && <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-surface text-accent shadow-card"><ToolIcon name="upload" className="h-6 w-6" /></span>}
        <button type="button" className="btn btn-primary btn-lg" onClick={() => input.current.click()}>{title}</button>
        <p className="mt-2 text-sm text-muted">or drop {multiple ? 'files' : 'a file'} here{!compact ? ', or paste with Ctrl+V' : ''}</p>
        {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
        {sample && !compact && <p className="mt-3"><button type="button" onClick={useSample} className="text-sm font-semibold text-accent-dark underline underline-offset-4 hover:no-underline">No file handy? Try a sample</button></p>}
      </div>
      {msg && <p className="mt-2 text-sm text-danger" role="alert">{msg}</p>}
      {pageDrag && (
        <div className="pointer-events-none fixed inset-0 z-[85] flex items-center justify-center bg-navy/60 p-6 animate-fade-in" aria-hidden="true">
          <div className="rounded-3xl border-2 border-dashed border-white/70 bg-navy/70 px-10 py-12 text-center text-white"><ToolIcon name="upload" className="mx-auto h-10 w-10" /><p className="mt-3 font-display text-2xl font-bold">Drop to open {multiple ? 'your files' : 'your file'}</p></div>
        </div>
      )}
    </div>
  );
}
