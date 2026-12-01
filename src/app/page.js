import Link from 'next/link';
import HeroSearch from '@/components/HeroSearch';
import ToolCard from '@/components/ToolCard';
import ToolIcon from '@/components/ToolIcon';
import Reveal from '@/components/Reveal';
import CountUp from '@/components/CountUp';
import YourTools from '@/components/YourTools';
import GuideCard from '@/components/GuideCard';
import { guides } from '@/content/guides';
import { liteTools, nav } from '@/tools/registry';
import { site } from '@/config/site';

const POPULAR = ['merge', 'compress', 'image-compressor', 'qr-code-generator', 'sign', 'image-resizer', 'redact', 'exif-viewer-remover'];
const FAQ = [
  ['Are the tools really free?', 'Yes. Every tool is free with no daily limits and no watermark on your results. There is nothing to sign up for. Where advertising is shown, it is what pays for the site.'],
  ['Are my files uploaded anywhere?', 'No. Your browser opens the file and the tool works on it right on your device. You can check this yourself: open your browser developer tools, switch to the Network tab, run any tool and watch that your file is never sent.'],
  ['Is there a file size limit?', 'There is no upload, so there is no upload limit. The limit is your device memory. Files above 250 MB are refused to protect your browser, and phones work best with smaller files.'],
  ['Which browsers and devices work?', 'Current Chrome, Edge, Firefox and Safari on computers, phones and tablets. The PDF tools use a compatibility build that also runs on older phones. A few features depend on the browser, for example Safari cannot save WebP images, and the tool tells you when it has to use another format.'],
  ['Can I trust the results?', 'Each tool page explains what it does and where its limits are, such as image-based PDF compression making text unselectable. Keep your original, and check the result before sending it, especially after redaction or signing.'],
  ['Do you keep or look at my documents?', 'We cannot, because they never reach us. The site has no accounts and no database.'],
];

function MiniQr() {
  const n = 9, cells = [];
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    const finder = (r < 3 && c < 3) || (r < 3 && c > 5) || (r > 5 && c < 3);
    const on = finder ? !(r % 6 === 1 && (c % 6 === 1)) : ((r * 5 + c * 3 + r * c) % 4) < 2;
    if (on) cells.push(<rect key={`${r}-${c}`} x={c * 10} y={r * 10} width="9" height="9" rx="1.5" />);
  }
  return <svg viewBox="0 0 90 90" className="h-24 w-24 text-ink" fill="currentColor" aria-hidden="true">{cells}</svg>;
}

function HeroVisual() {
  return (
    <div className="relative mx-auto h-[520px] w-full max-w-[540px]" aria-hidden="true">
      <div className="absolute right-6 top-0 h-48 w-48 rounded-full bg-sun" />
      <div className="absolute bottom-16 left-0 h-32 w-44 rounded-[2rem] bg-brand-soft" />
      <div className="absolute right-0 top-28 h-24 w-24 rounded-2xl bg-brand-solid" />
      <div className="theme-pdf-tools absolute left-0 top-4 w-[300px] animate-floaty rounded-2xl border border-line bg-surface p-4 shadow-lift">
        <div className="flex items-center gap-3"><span className="tile"><ToolIcon name="merge" className="h-6 w-6" /></span><span className="font-display font-bold">Merge PDF</span></div>
        <div className="mt-4 space-y-2 text-xs font-semibold">
          <div className="flex items-center justify-between rounded-lg bg-mist px-3 py-2"><span>contract.pdf</span><span className="text-muted">12 pages</span></div>
          <div className="flex items-center justify-between rounded-lg bg-mist px-3 py-2"><span>terms.pdf</span><span className="text-muted">4 pages</span></div>
        </div>
        <div className="mt-3 flex items-center justify-between rounded-lg bg-accent px-3 py-2 text-xs font-semibold text-onaccent"><span>merged.pdf</span><span>16 pages</span></div>
      </div>
      <div className="theme-image-tools absolute right-0 top-[218px] w-[290px] animate-floaty-slow rounded-2xl border border-line bg-surface p-4 shadow-lift">
        <div className="flex items-center justify-between"><div className="flex items-center gap-3"><span className="tile"><ToolIcon name="compress" className="h-6 w-6" /></span><span className="font-display font-bold">Image Compressor</span></div></div>
        <div className="mt-4 flex items-center justify-between text-xs font-semibold"><span>photo.jpg</span><span className="text-muted">3.2 MB</span></div>
        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-mist"><div className="h-full animate-grow rounded-full bg-accent" style={{ '--w': '15%' }} /></div>
        <div className="mt-2 flex items-center justify-between text-xs font-semibold"><span className="text-accent-dark">480 KB</span><span className="rounded-full bg-sun px-2 py-0.5 text-[#0B1220]">85% smaller</span></div>
      </div>
      <div className="absolute bottom-0 left-6 flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 shadow-lift animate-floaty [animation-delay:-2s]">
        <MiniQr />
        <div><p className="font-display font-bold">QR Code</p><p className="mt-1 text-xs text-muted">Link, Wi-Fi, contact</p></div>
      </div>
    </div>
  );
}

export default function Home() {
  const popular = POPULAR.map((s) => liteTools.find((t) => t.slug === s)).filter(Boolean);
  const ld = [
    { '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: site.url, description: site.description },
    { '@context': 'https://schema.org', '@type': 'Organization', name: site.name, url: site.url, email: site.contactEmail },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <section className="hero-dots relative overflow-hidden border-b border-line">
        <div className="wrap grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-bold text-ink/80 shadow-sm"><span className="h-2 w-2 rounded-full bg-sun" />Free. Private. No sign-up.</p>
            <h1 className="mt-5 animate-fade-up text-[2.6rem] font-extrabold leading-[1.04] [animation-delay:60ms] sm:text-6xl lg:text-[4.2rem]">
              Every file tool you need. <span className="marker">None of the uploads.</span>
            </h1>
            <p className="mt-5 max-w-xl animate-fade-up text-lg leading-relaxed text-ink/70 [animation-delay:120ms]">
              Merge and sign PDFs, compress images, format JSON, make QR codes. It all runs inside your browser, so your files never leave your device.
            </p>
            <div className="mt-8 max-w-xl animate-fade-up [animation-delay:180ms]"><HeroSearch tools={liteTools} /></div>
            <ul className="mt-5 flex animate-fade-up flex-wrap gap-2 [animation-delay:240ms]">
              {popular.slice(0, 5).map((t) => (
                <li key={t.href}><Link href={t.href} className={`theme-${t.category} inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-accent hover:text-accent-dark`}><ToolIcon name={t.icon} className="h-4 w-4 text-accent" />{t.title}</Link></li>
              ))}
            </ul>
          </div>
          <div className="hidden animate-fade-up [animation-delay:200ms] sm:block"><HeroVisual /></div>
        </div>
      </section>

      <section className="border-b border-line bg-surface" aria-label="At a glance">
        <dl className="wrap grid grid-cols-2 divide-x divide-line md:grid-cols-4">
          {[[liteTools.length, '', 'Free tools'], [0, '', 'Files uploaded'], [0, '', 'Sign-ups needed'], [100, '%', 'In your browser']].map(([n, suf, l]) => (
            <div key={l} className="px-4 py-7 text-center sm:py-9"><dt className="order-2 mt-1 text-sm text-muted">{l}</dt><dd className="font-display text-4xl font-extrabold sm:text-5xl"><CountUp to={n} suffix={suf} /></dd></div>
          ))}
        </dl>
      </section>

      <YourTools tools={liteTools} />

      <section className="wrap pt-20" aria-labelledby="cats">
        <Reveal><h2 id="cats" className="max-w-2xl text-3xl font-extrabold sm:text-5xl">Pick a toolbox.</h2><p className="mt-3 max-w-xl text-lg text-muted">Three collections to start with, and new tools are added regularly.</p></Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {nav.map((c, i) => (
            <Reveal key={c.key} delay={i * 100}>
              <Link href={`/${c.key}/`} className={`theme-${c.key} group relative block h-full overflow-hidden rounded-3xl bg-accent p-7 text-onaccent transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-9`}>
                <ToolIcon name={c.tools[0].icon} className="absolute -right-8 -top-8 h-56 w-56 text-onaccent opacity-[0.12] transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105" />
                <p className="text-sm font-semibold uppercase tracking-wider text-onaccent/75">{c.tools.length} tools</p>
                <h3 className="mt-2 text-3xl font-extrabold sm:text-4xl">{c.title}</h3>
                <p className="mt-3 max-w-sm text-onaccent/85">{c.blurb}</p>
                <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 text-sm font-medium">
                  {c.tools.slice(0, 6).map((t) => (<li key={t.href} className="flex items-center gap-2"><ToolIcon name="check" className="h-4 w-4 shrink-0 text-onaccent" />{t.title}</li>))}
                </ul>
                <span className="mt-8 inline-flex items-center gap-2 rounded-xl bg-surface px-4 py-2.5 text-sm font-bold text-accent-dark transition group-hover:bg-sun group-hover:text-[#0B1220]">Explore {c.title.toLowerCase()} <ToolIcon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap pt-24" aria-labelledby="popular">
        <Reveal><h2 id="popular" className="text-3xl font-extrabold sm:text-4xl">Most used tools</h2></Reveal>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {popular.map((t, i) => (<Reveal as="li" key={t.href} delay={(i % 4) * 70}><ToolCard tool={t} /></Reveal>))}
        </ul>
      </section>

      <section className="mt-24 bg-mist py-20" aria-labelledby="how">
        <div className="wrap">
          <Reveal><h2 id="how" className="text-3xl font-extrabold sm:text-4xl">How it works</h2><p className="mt-3 max-w-xl text-lg text-muted">Three steps, and no waiting for an upload.</p></Reveal>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {[['upload', 'Choose your file', 'Drop it on the page or browse for it. It is opened by your browser. Nothing is sent to a server.'], ['bolt', 'Adjust the options', 'Set the quality, the pages or the size. Many tools show a live preview so you see the result first.'], ['arrow', 'Download the result', 'Your browser saves the finished file straight to your device. No watermark, no email wall.']].map(([ic, h, p], i) => (
              <Reveal as="li" key={h} delay={i * 110}>
                <div className="relative h-full rounded-3xl border border-line bg-surface p-7 shadow-card">
                  <span className="absolute right-6 top-4 font-display text-6xl font-extrabold text-ink/[0.06]">0{i + 1}</span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand"><ToolIcon name={ic} className="h-6 w-6" /></span>
                  <h3 className="mt-5 text-xl font-bold">{h}</h3><p className="mt-2 leading-relaxed text-muted">{p}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-navy py-20 text-white" aria-labelledby="privacy">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-wider text-sun">Privacy by design</p>
            <h2 id="privacy" className="mt-3 text-3xl font-extrabold sm:text-5xl">Your files never leave your device.</h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/75">Most online tools ask you to upload your contract, ID or photos to a server first. SRSnapBox has no server that handles files. The work happens in your browser, so there is no copy of your document anywhere else.</p>
            <ul className="mt-7 flex flex-wrap gap-3 text-sm font-semibold">
              {['No upload', 'No account', 'No watermark'].map((t) => (<li key={t} className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2"><ToolIcon name="check" className="h-4 w-4 text-sun" />{t}</li>))}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <div className="rounded-3xl bg-navy-2 p-7 ring-1 ring-white/10 sm:p-9">
              <p className="font-display text-xl font-bold">Check it yourself</p>
              <ol className="mt-5 space-y-5 text-white/80">
                {['Open your browser developer tools (press F12) and choose the Network tab.', 'Use any tool on any file.', 'Look at the list of requests. Your file is never sent anywhere.'].map((t, i) => (
                  <li key={t} className="flex gap-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sun font-display font-extrabold text-[#0B1220]">{i + 1}</span><span className="pt-1">{t}</span></li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="wrap pt-24" aria-labelledby="guides">
        <Reveal><div className="flex flex-wrap items-end justify-between gap-3"><h2 id="guides" className="text-3xl font-extrabold sm:text-4xl">Guides</h2><Link href="/guides/" className="text-sm font-semibold text-brand hover:underline">All guides &rarr;</Link></div></Reveal>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">{guides.slice(0, 3).map((g, i) => (<Reveal as="li" key={g.slug} delay={i * 90}><GuideCard guide={g} /></Reveal>))}</ul>
      </section>

      <section className="wrap grid gap-10 pt-24 lg:grid-cols-[0.8fr_1.2fr]" aria-labelledby="faq">
        <Reveal><h2 id="faq" className="text-3xl font-extrabold sm:text-4xl">Questions, answered</h2><p className="mt-3 text-lg text-muted">Still unsure? <Link href="/contact/" className="font-semibold text-brand underline">Ask us</Link>.</p></Reveal>
        <Reveal delay={100}>
          <div className="divide-y divide-line rounded-3xl border border-line bg-surface shadow-card">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group px-6 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold marker:hidden">{q}<ToolIcon name="chevron" className="h-5 w-5 shrink-0 text-brand transition-transform group-open:rotate-180" /></summary>
                <p className="mt-3 leading-relaxed text-muted">{a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="wrap pt-24">
        <Reveal>
          <div className="hero-dots relative overflow-hidden rounded-[2rem] bg-brand-solid px-6 py-14 text-center text-white sm:px-12 sm:py-16">
            <h2 className="text-3xl font-extrabold sm:text-5xl">Ready when you are.</h2>
            <p className="mx-auto mt-3 max-w-lg text-lg text-white/85">Pick a tool and get it done in seconds. No account, no upload, no waiting.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/pdf-tools/" className="btn btn-lg border-white bg-[#fff] text-[#1F36CC] hover:bg-sun hover:text-[#0B1220]">Browse PDF tools</Link>
              <Link href="/image-tools/" className="btn btn-lg border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white">Browse image tools</Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
