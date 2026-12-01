'use client';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { generatePassword, estimateStrength, passwordPools } from '@/lib/dev/pure';
import { usePersist } from '@/lib/usePersist';
import { CopyButton } from '@/components/DevParts';
import { Notice } from '@/lib/ui';

const COLORS = ['bg-danger', 'bg-danger', 'bg-sun', 'bg-accent', 'bg-accent'];

function Meter({ s }) {
  return (
    <div>
      <div className="flex gap-1" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <span key={i} className={`h-2 flex-1 rounded-full ${s.bits && i <= s.level ? COLORS[s.level] : 'bg-line'}`} />)}</div>
      <p className="mt-2 text-sm"><span className="font-semibold">{s.label}</span> <span className="text-muted">· about {Math.round(s.bits)} bits</span></p>
    </div>
  );
}

export default function PasswordTool() {
  const [length, setLength] = usePersist('pw.length', 18);
  const [lower, setLower] = usePersist('pw.lower', true);
  const [upper, setUpper] = usePersist('pw.upper', true);
  const [digits, setDigits] = usePersist('pw.digits', true);
  const [symbols, setSymbols] = usePersist('pw.symbols', true);
  const [ambiguous, setAmbiguous] = usePersist('pw.ambiguous', false);
  const [pw, setPw] = useState('');
  const [list, setList] = useState([]);
  const [error, setError] = useState('');
  const [mine, setMine] = useState('');
  const [show, setShow] = useState(false);
  const opts = useMemo(() => ({ length, lower, upper, digits, symbols, avoidAmbiguous: ambiguous }), [length, lower, upper, digits, symbols, ambiguous]);

  const make = useCallback(() => { try { setPw(generatePassword(opts)); setList(Array.from({ length: 5 }, () => generatePassword(opts))); setError(''); } catch (e) { setError(e.message); setPw(''); setList([]); } }, [opts]);
  useEffect(() => { make(); }, [make]);
  const poolSize = passwordPools(opts).join('').length;
  const gen = pw ? { ...estimateStrength(pw), bits: Math.round(length * Math.log2(Math.max(poolSize, 2)) * 10) / 10 } : estimateStrength('');
  if (pw) { gen.level = gen.bits < 40 ? 1 : gen.bits < 60 ? 2 : gen.bits < 80 ? 3 : 4; gen.label = ['Very weak', 'Weak', 'Fair', 'Strong', 'Very strong'][gen.level]; }
  const my = estimateStrength(mine);

  return (
    <div className="space-y-6">
      <div className="panel space-y-5">
        <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-mist p-4">
          <output aria-live="polite" className="min-w-0 flex-1 break-all font-mono text-xl sm:text-2xl" data-testid="password">{pw || 'Choose at least one kind of character'}</output>
          <button className="btn" onClick={make} aria-label="Generate a new password">New</button><CopyButton text={pw} label="Copy" className="!min-h-[44px] !rounded-xl !px-4 !text-sm btn-primary" />
        </div>
        {pw && <Meter s={gen} />}
        <div className="grid gap-5 sm:grid-cols-2">
          <div><label className="label" htmlFor="len">Length: {length}</label><input id="len" type="range" min="8" max="64" className="w-full" value={length} onChange={(e) => setLength(+e.target.value)} /></div>
          <fieldset className="grid grid-cols-2 gap-2 text-sm">
            <legend className="label">Include</legend>
            {[['Lowercase a-z', lower, setLower], ['Uppercase A-Z', upper, setUpper], ['Numbers 0-9', digits, setDigits], ['Symbols !@#$', symbols, setSymbols]].map(([l, v, set]) => <label key={l} className="flex items-center gap-2"><input type="checkbox" checked={v} onChange={(e) => set(e.target.checked)} />{l}</label>)}
          </fieldset>
        </div>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={ambiguous} onChange={(e) => setAmbiguous(e.target.checked)} /> Avoid look-alike characters (I, l, 1, O, 0, o)</label>
        <Notice error={error} />
        <p className="text-xs text-muted">Passwords are created in your browser with the secure random generator built into it. Nothing is sent or stored.</p>
      </div>
      {list.length > 0 && (
        <div className="panel"><p className="mb-3 text-sm font-semibold">More to choose from</p>
          <ul className="space-y-2">{list.map((p, i) => (<li key={i} className="flex items-center gap-3 rounded-xl border border-line px-3 py-2"><code className="min-w-0 flex-1 break-all font-mono text-sm">{p}</code><CopyButton text={p} /></li>))}</ul></div>
      )}
      <div className="panel space-y-4">
        <div><h2 className="text-xl font-bold">Check a password you already use</h2><p className="mt-1 text-sm text-muted">It is judged on your device. Never type a password you use into a site you do not trust, and this one does not send anything anywhere.</p></div>
        <div className="flex gap-2"><input type={show ? 'text' : 'password'} className="field font-mono" autoComplete="off" spellCheck={false} aria-label="Password to check" value={mine} onChange={(e) => setMine(e.target.value)} placeholder="Type a password to test" /><button className="btn" onClick={() => setShow(!show)} aria-pressed={show}>{show ? 'Hide' : 'Show'}</button></div>
        {mine && (<>
          <Meter s={my} />
          <dl className="grid gap-3 text-sm sm:grid-cols-2">
            <div className="rounded-xl bg-mist p-3"><dt className="text-xs font-semibold text-muted">Fast attack on a stolen database</dt><dd className="mt-1 font-semibold">{my.offline}</dd></div>
            <div className="rounded-xl bg-mist p-3"><dt className="text-xs font-semibold text-muted">Guessing through a login page</dt><dd className="mt-1 font-semibold">{my.online}</dd></div>
          </dl>
          {my.issues.length > 0 && <ul className="list-disc space-y-1 pl-5 text-sm text-muted">{my.issues.map((i) => <li key={i}>{i}</li>)}</ul>}
        </>)}
      </div>
    </div>
  );
}
