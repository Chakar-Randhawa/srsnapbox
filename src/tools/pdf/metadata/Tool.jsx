'use client';
import { useState } from 'react';
import FileDrop from '@/components/FileDrop';
import { readFile, downloadBytes, formatBytes, baseName } from '@/lib/pdf/engine';
import { readMeta, writeMeta } from '@/lib/pdf/ops';
import { useTask, Notice } from '@/lib/ui';

const FIELDS = [['title', 'Title'], ['author', 'Author'], ['subject', 'Subject'], ['keywords', 'Keywords'], ['creator', 'Created with (creator)'], ['producer', 'Converted by (producer)']];

export default function MetadataTool() {
  const [doc, setDoc] = useState(null);
  const [form, setForm] = useState({});
  const [removeXmp, setRemoveXmp] = useState(true);
  const [clean, setClean] = useState({ removeComments: false, removeAttachments: false, removeScripts: false });
  const { busy, error, run, setError } = useTask();

  const load = (files) => run(async () => {
    const f = files[0];
    const bytes = await readFile(f);
    const meta = await readMeta(bytes);
    setDoc({ name: f.name, size: f.size, bytes, meta });
    setForm({ title: meta.title, author: meta.author, subject: meta.subject, keywords: meta.keywords, creator: meta.creator, producer: meta.producer });
  });

  const save = (strip) => run(async () => {
    const out = await writeMeta(doc.bytes, form, { strip, removeXmp, ...clean });
    downloadBytes(out, `${baseName(doc.name)}${strip ? '-clean' : '-edited'}.pdf`);
  });

  if (!doc) return (<div className="space-y-4"><FileDrop accept=".pdf,application/pdf" sample="pdf" title="Choose a PDF" onFiles={load} /><Notice error={error} /></div>);
  const m = doc.meta;
  const date = (s) => (s ? new Date(s).toLocaleString() : 'Not set');

  return (
    <div className="panel space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm"><span className="font-medium">{doc.name}</span> <span className="text-muted">({m.pageCount} pages, {formatBytes(doc.size)})</span></p>
        <button className="btn btn-sm" onClick={() => { setDoc(null); setError(''); }}>Choose another file</button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {FIELDS.map(([k, label]) => (
          <div key={k}><label className="label" htmlFor={k}>{label}</label>
            <input id={k} className="field" value={form[k] || ''} onChange={(e) => setForm({ ...form, [k]: e.target.value })} placeholder="Empty" /></div>
        ))}
      </div>
      <dl className="grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
        <div className="flex justify-between gap-2"><dt className="text-muted">Created</dt><dd>{date(m.created)}</dd></div>
        <div className="flex justify-between gap-2"><dt className="text-muted">Last modified</dt><dd>{date(m.modified)}</dd></div>
        <div className="flex justify-between gap-2"><dt className="text-muted">Hidden XMP metadata block</dt><dd>{m.hasXmp ? 'Present' : 'Not found'}</dd></div>
      </dl>
      {m.hasXmp && (
        <label className="flex gap-2 text-sm"><input type="checkbox" checked={removeXmp} onChange={(e) => setRemoveXmp(e.target.checked)} className="mt-1" />
          <span>Also remove the XMP block when saving edits. It can repeat the old title, author and software, so leaving it would contradict your edits.</span></label>
      )}
      {(m.comments > 0 || m.attachments > 0 || m.hasScripts) && (
        <fieldset className="rounded-md border border-line p-3 text-sm">
          <legend className="px-1 text-xs font-medium text-muted">Also clean inside the document</legend>
          {m.comments > 0 && <label className="flex gap-2 py-1"><input type="checkbox" checked={clean.removeComments} onChange={(e) => setClean({ ...clean, removeComments: e.target.checked })} className="mt-1" /><span>Remove {m.comments} comment{m.comments === 1 ? '' : 's'} and markup (notes, highlights, drawings). Links and form fields are kept.</span></label>}
          {m.attachments > 0 && <label className="flex gap-2 py-1"><input type="checkbox" checked={clean.removeAttachments} onChange={(e) => setClean({ ...clean, removeAttachments: e.target.checked })} className="mt-1" /><span>Remove attached files</span></label>}
          {m.hasScripts && <label className="flex gap-2 py-1"><input type="checkbox" checked={clean.removeScripts} onChange={(e) => setClean({ ...clean, removeScripts: e.target.checked })} className="mt-1" /><span>Remove JavaScript and actions that run when the file opens</span></label>}
        </fieldset>
      )}
      <Notice error={error} />
      <div className="flex flex-wrap gap-2">
        <button className="btn btn-primary" disabled={busy} onClick={() => save(false)}>Save with my edits</button>
        <button className="btn" disabled={busy} onClick={() => save(true)}>Remove all metadata</button>
      </div>
      <p className="text-xs text-muted">Dates are shown for information. Editing keeps them as they were; removing all metadata deletes them.</p>
    </div>
  );
}
