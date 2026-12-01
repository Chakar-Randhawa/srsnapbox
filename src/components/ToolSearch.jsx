'use client';
import { useState } from 'react';
import ToolCard from './ToolCard';
import ToolIcon from './ToolIcon';
import { searchTools } from '@/lib/search';

export default function ToolSearch({ tools, showSearch = true }) {
  const [q, setQ] = useState('');
  const list = q.trim() ? searchTools(tools, q, 50) : tools;
  return (
    <div>
      {showSearch && (
        <div className="relative mb-6 max-w-md">
          <label htmlFor="tool-search" className="sr-only">Find a tool</label>
          <ToolIcon name="search" className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
          <input id="tool-search" type="search" className="field pl-11" placeholder="Find a tool: merge, compress, QR..." value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
      )}
      {list.length ? (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((t) => (<li key={t.href}><ToolCard tool={t} /></li>))}
        </ul>
      ) : <p className="text-sm text-muted" role="status">No tool matches that search. Try a different word, such as &quot;merge&quot; or &quot;image&quot;.</p>}
    </div>
  );
}
