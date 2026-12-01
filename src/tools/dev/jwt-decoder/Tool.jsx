'use client';
import { useEffect, useMemo, useState } from 'react';
import { decodeJwt, verifyHmacJwt, jwtTimes } from '@/lib/dev/pure';
import { CopyButton } from '@/components/DevParts';
import { Notice } from '@/lib/ui';

const SAMPLE = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';

export default function JwtTool() {
  const [token, setToken] = useState('');
  const [secret, setSecret] = useState('');
  const [check, setCheck] = useState(null);
  const res = useMemo(() => { if (!token.trim()) return null; try { return { ok: true, ...decodeJwt(token) }; } catch (e) { return { ok: false, error: e.message }; } }, [token]);
  const times = useMemo(() => (res?.ok ? jwtTimes(res.payload) : null), [res]);

  useEffect(() => {
    let alive = true;
    if (!res?.ok || !secret) { setCheck(null); return; }
    verifyHmacJwt(token, secret).then((r) => alive && setCheck(r)).catch(() => alive && setCheck({ error: true }));
    return () => { alive = false; };
  }, [res, secret, token]);

  const pretty = (o) => JSON.stringify(o, null, 2);
  const badge = times?.status === 'Expired' ? 'bg-danger/15 text-danger' : times?.status === 'Not valid yet' ? 'bg-sun/30 text-ink' : 'bg-accent/15 text-accent-dark';

  return (
    <div className="space-y-4">
      <div><div className="mb-1 flex items-center justify-between"><label className="label !mb-0" htmlFor="jwt">Paste a JSON Web Token</label><button className="btn btn-sm" onClick={() => setToken(SAMPLE)}>Sample</button></div>
        <textarea id="jwt" className="code h-[130px] w-full break-all" spellCheck={false} value={token} onChange={(e) => setToken(e.target.value)} placeholder="eyJhbGciOiJIUzI1NiIs..." /></div>
      <p className="text-xs text-muted">Tokens can be credentials. This page decodes them on your device and does not send them anywhere. Still, do not paste live production tokens into tools you do not trust.</p>
      {res && !res.ok && <Notice error={res.error} />}
      {res?.ok && (<>
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="panel space-y-2"><div className="flex items-center justify-between"><h2 className="font-display text-lg font-bold text-accent-dark">Header</h2><CopyButton text={pretty(res.header)} /></div><pre className="overflow-x-auto rounded-xl bg-mist p-3 font-mono text-[13px]" data-testid="jwt-header">{pretty(res.header)}</pre></div>
          <div className="panel space-y-2"><div className="flex items-center justify-between"><h2 className="font-display text-lg font-bold text-accent-dark">Payload</h2><CopyButton text={pretty(res.payload)} /></div><pre className="overflow-x-auto rounded-xl bg-mist p-3 font-mono text-[13px]" data-testid="jwt-payload">{pretty(res.payload)}</pre></div>
        </div>
        <div className="panel space-y-3">
          <div className="flex flex-wrap items-center gap-3"><h2 className="font-display text-lg font-bold">Time claims</h2><span className={`rounded-full px-3 py-1 text-xs font-bold ${badge}`}>{times.status}</span></div>
          {times.times.length ? (<dl className="divide-y divide-line text-sm">{times.times.map((t) => (<div key={t.claim} className="flex flex-wrap justify-between gap-2 py-2"><dt className="text-muted">{t.label} <code className="text-xs">({t.claim})</code></dt><dd className="font-mono">{t.iso.replace('T', ' ').replace('.000Z', ' UTC')}</dd></div>))}</dl>) : <p className="text-sm text-muted">This token has no iat, nbf or exp claims.</p>}
        </div>
        <div className="panel space-y-3">
          <h2 className="font-display text-lg font-bold">Signature</h2>
          <p className="break-all font-mono text-xs text-muted">{res.signature}</p>
          {['HS256', 'HS384', 'HS512'].includes(res.header.alg) ? (<>
            <label className="label" htmlFor="sec">Secret, to check that the signature is genuine</label>
            <input id="sec" className="field font-mono" autoComplete="off" spellCheck={false} value={secret} onChange={(e) => setSecret(e.target.value)} placeholder="Your signing secret" />
            {check?.supported && (check.valid ? <p className="text-sm font-semibold text-accent-dark" data-testid="jwt-valid">Signature verified. The token was signed with this secret.</p> : <p className="text-sm font-semibold text-danger">Signature does not match this secret.</p>)}
          </>) : <p className="text-sm text-muted">Algorithm {String(res.header.alg)} needs a public key to verify, which this tool does not take. The decoded contents above are still correct, but they are not proof of who issued the token.</p>}
          <p className="text-xs text-muted">Decoding is not verification. Anyone can read a JWT, and only a signature check proves it was not altered.</p>
        </div>
      </>)}
    </div>
  );
}
