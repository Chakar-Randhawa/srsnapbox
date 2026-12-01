'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import qrcode from 'qrcode-generator';
import { downloadBlob } from '@/lib/pdf/engine';
import { wifiString, smsString, vcardString } from '@/lib/image/pure';
import { Notice } from '@/lib/ui';
import { usePersist } from '@/lib/usePersist';

// Encode text as UTF-8 so non-English characters scan correctly. Works with every build of the library.
qrcode.stringToBytes = (str) => Array.from(new TextEncoder().encode(str));

const lum = (hex) => { const n = parseInt(hex.slice(1), 16); const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f((n >> 16) & 255) + 0.7152 * f((n >> 8) & 255) + 0.0722 * f(n & 255); };
const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

export default function QrTool() {
  const [kind, setKind] = useState('text');
  const [text, setText] = useState('');
  const [wifi, setWifi] = useState({ ssid: '', password: '', security: 'WPA', hidden: false });
  const [mail, setMail] = useState({ to: '', subject: '', body: '' });
  const [phone, setPhone] = useState('');
  const [sms, setSms] = useState({ number: '', message: '' });
  const [card, setCard] = useState({ first: '', last: '', org: '', title: '', phone: '', email: '', url: '' });
  const [ecc, setEcc] = usePersist('qr.ecc', 'M');
  const [size, setSize] = usePersist('qr.size', 512);
  const [margin, setMargin] = usePersist('qr.margin', 4);
  const [fg, setFg] = usePersist('qr.fg', '#000000');
  const [bg, setBg] = usePersist('qr.bg', '#ffffff');
  const canvas = useRef(null);

  const content = kind === 'text' ? text : kind === 'wifi' ? (wifi.ssid ? wifiString(wifi) : '')
    : kind === 'email' ? (mail.to ? `mailto:${mail.to}?subject=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(mail.body)}` : '')
    : kind === 'sms' ? (sms.number ? smsString(sms.number, sms.message) : '')
    : kind === 'vcard' ? (card.first || card.last ? vcardString(card) : '')
    : phone ? `tel:${phone.replace(/\s+/g, '')}` : '';

  const qr = useMemo(() => {
    if (!content.trim() || content === 'https://') return { error: '' };
    try { const q = qrcode(0, ecc); q.addData(content); q.make(); return { q, n: q.getModuleCount() }; }
    catch { return { error: 'That is too much data for a QR code at this error-correction level. Shorten the text or choose a lower level.' }; }
  }, [content, ecc]);

  const cell = qr.n ? Math.max(1, Math.floor(size / (qr.n + margin * 2))) : 1;
  useEffect(() => {
    if (!qr.q || !canvas.current) return;
    const total = (qr.n + margin * 2) * cell, c = canvas.current;
    c.width = c.height = total;
    const x = c.getContext('2d');
    x.fillStyle = bg; x.fillRect(0, 0, total, total);
    x.fillStyle = fg;
    for (let r = 0; r < qr.n; r++) for (let k = 0; k < qr.n; k++) if (qr.q.isDark(r, k)) x.fillRect((k + margin) * cell, (r + margin) * cell, cell, cell);
  }, [qr, cell, margin, fg, bg]);

  const png = () => canvas.current.toBlob((b) => b && downloadBlob(b, 'qr-code.png'), 'image/png');
  const svg = () => {
    const t = qr.n + margin * 2; let d = '';
    for (let r = 0; r < qr.n; r++) for (let k = 0; k < qr.n; k++) if (qr.q.isDark(r, k)) d += `M${k + margin} ${r + margin}h1v1h-1z`;
    const s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${t}" width="${size}" height="${size}" shape-rendering="crispEdges"><rect width="${t}" height="${t}" fill="${bg}"/><path d="${d}" fill="${fg}"/></svg>`;
    downloadBlob(new Blob([s], { type: 'image/svg+xml' }), 'qr-code.svg');
  };

  const ratio = contrast(fg, bg);
  const warn = ratio < 3 ? 'The colours are too similar. Many scanners will fail. Use a dark code on a light background.' : lum(fg) > lum(bg) ? 'A light code on a dark background (inverted) is not read by every scanner. Test it before printing.' : '';

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
      <div className="space-y-4">
        <div className="panel space-y-3">
          <div role="tablist" className="grid grid-cols-3 gap-1 sm:grid-cols-6">
            {[['text', 'Link or text'], ['wifi', 'Wi-Fi'], ['email', 'Email'], ['phone', 'Phone'], ['sms', 'SMS'], ['vcard', 'Contact']].map(([k, l]) => (
              <button key={k} role="tab" aria-selected={kind === k} className={`btn btn-sm ${kind === k ? 'btn-primary' : ''}`} onClick={() => setKind(k)}>{l}</button>
            ))}
          </div>
          {kind === 'text' && <div><label className="label" htmlFor="qt">Web address or any text</label><textarea id="qt" rows={3} placeholder="https://example.com" className="field py-2" value={text} onChange={(e) => setText(e.target.value)} /></div>}
          {kind === 'wifi' && (
            <div className="grid gap-3 sm:grid-cols-2">
              <div><label className="label" htmlFor="ws">Network name</label><input id="ws" className="field" value={wifi.ssid} onChange={(e) => setWifi({ ...wifi, ssid: e.target.value })} /></div>
              <div><label className="label" htmlFor="wp">Password</label><input id="wp" className="field" disabled={wifi.security === 'nopass'} value={wifi.password} onChange={(e) => setWifi({ ...wifi, password: e.target.value })} /></div>
              <div><label className="label" htmlFor="wt">Security</label><select id="wt" className="field" value={wifi.security} onChange={(e) => setWifi({ ...wifi, security: e.target.value })}><option value="WPA">WPA / WPA2 / WPA3</option><option value="WEP">WEP</option><option value="nopass">No password</option></select></div>
              <label className="flex items-end gap-2 pb-3 text-sm"><input type="checkbox" checked={wifi.hidden} onChange={(e) => setWifi({ ...wifi, hidden: e.target.checked })} /> Hidden network</label>
            </div>
          )}
          {kind === 'email' && (
            <div className="grid gap-3">
              <div><label className="label" htmlFor="et">To</label><input id="et" type="email" className="field" value={mail.to} onChange={(e) => setMail({ ...mail, to: e.target.value })} /></div>
              <div><label className="label" htmlFor="es">Subject</label><input id="es" className="field" value={mail.subject} onChange={(e) => setMail({ ...mail, subject: e.target.value })} /></div>
              <div><label className="label" htmlFor="eb">Message</label><textarea id="eb" rows={3} className="field py-2" value={mail.body} onChange={(e) => setMail({ ...mail, body: e.target.value })} /></div>
            </div>
          )}
          {kind === 'sms' && (
            <div className="grid gap-3">
              <div><label className="label" htmlFor="sn">Phone number with country code</label><input id="sn" className="field" placeholder="+1 555 123 4567" value={sms.number} onChange={(e) => setSms({ ...sms, number: e.target.value })} /></div>
              <div><label className="label" htmlFor="sm">Message</label><textarea id="sm" rows={2} className="field py-2" value={sms.message} onChange={(e) => setSms({ ...sms, message: e.target.value })} /></div>
            </div>
          )}
          {kind === 'vcard' && (
            <div className="grid gap-3 sm:grid-cols-2">
              {[['first', 'First name'], ['last', 'Last name'], ['org', 'Company'], ['title', 'Job title'], ['phone', 'Mobile phone'], ['email', 'Email'], ['url', 'Website']].map(([k, l]) => (
                <div key={k}><label className="label" htmlFor={`vc${k}`}>{l}</label><input id={`vc${k}`} className="field" value={card[k]} onChange={(e) => setCard({ ...card, [k]: e.target.value })} /></div>
              ))}
            </div>
          )}
          {kind === 'phone' && <div><label className="label" htmlFor="ph">Phone number with country code</label><input id="ph" className="field" placeholder="+1 555 123 4567" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>}
        </div>
        <div className="panel grid gap-3 sm:grid-cols-2">
          <div><label className="label" htmlFor="ec">Error correction</label>
            <select id="ec" className="field" value={ecc} onChange={(e) => setEcc(e.target.value)}><option value="L">Low (7%), smallest code</option><option value="M">Medium (15%), default</option><option value="Q">Quartile (25%)</option><option value="H">High (30%), most robust</option></select></div>
          <div><label className="label" htmlFor="sz">Size: about {size} px</label><input id="sz" type="range" min="200" max="1600" step="50" className="w-full" value={size} onChange={(e) => setSize(+e.target.value)} /></div>
          <div><label className="label" htmlFor="mg">Quiet border: {margin} modules</label><input id="mg" type="range" min="0" max="8" className="w-full" value={margin} onChange={(e) => setMargin(+e.target.value)} /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label" htmlFor="fg">Code colour</label><input id="fg" type="color" className="field p-1" value={fg} onChange={(e) => setFg(e.target.value)} /></div>
            <div><label className="label" htmlFor="bgc">Background</label><input id="bgc" type="color" className="field p-1" value={bg} onChange={(e) => setBg(e.target.value)} /></div>
          </div>
        </div>
        {warn && <Notice tone="info">{warn}</Notice>}
      </div>
      <aside className="panel h-fit space-y-3 lg:sticky lg:top-4">
        <p className="text-sm font-medium">Your QR code</p>
        {qr.q ? (<>
          <canvas ref={canvas} className="mx-auto block w-full max-w-[300px] rounded border border-line" aria-label="Generated QR code" />
          <p className="text-center text-xs text-muted">{qr.n} x {qr.n} modules. Leave the border in place, scanners need it.</p>
          <div className="grid grid-cols-2 gap-2"><button className="btn btn-primary" onClick={png}>Download PNG</button><button className="btn" onClick={svg}>Download SVG</button></div>
        </>) : qr.error ? <Notice error={qr.error} /> : <p className="text-sm text-muted">Enter something on the left and the code appears here. It updates as you type.</p>}
      </aside>
    </div>
  );
}
