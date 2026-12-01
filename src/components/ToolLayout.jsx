import Link from 'next/link';
import ToolLoader from './ToolLoader';
import AdSlot from './AdSlot';
import ToolIcon from './ToolIcon';
import ToolCard from './ToolCard';
import Toc from './Toc';
import Reveal from './Reveal';
import ToolPrefs from './ToolPrefs';
import { toolsIn, categories, lite, relatedTo } from '@/tools/registry';
import { formatDate } from '@/config/dates';
import { site } from '@/config/site';

const slug = (h) => h.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function ToolLayout({ tool }) {
  const cat = categories[tool.category];
  const together = relatedTo(tool).map(lite);
  const more = toolsIn(tool.category).filter((t) => t.slug !== tool.slug && !together.some((x) => x.slug === t.slug)).slice(0, 3).map(lite);
  const toc = [...tool.sections.map((s) => ({ id: slug(s.h), h: s.h })), { id: 'faq', h: 'Questions and answers' }];
  const ld = [
    { '@context': 'https://schema.org', '@type': 'WebApplication', name: tool.title, description: tool.description, url: `${site.url}${tool.href}`, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: tool.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    { '@context': 'https://schema.org', '@type': 'HowTo', name: `How to use ${tool.title}`, totalTime: 'PT1M', step: tool.steps.map((text, i) => ({ '@type': 'HowToStep', position: i + 1, name: `Step ${i + 1}`, text })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: site.url }, { '@type': 'ListItem', position: 2, name: cat.title, item: `${site.url}/${tool.category}/` }, { '@type': 'ListItem', position: 3, name: tool.title, item: `${site.url}${tool.href}` }] },
  ];
  return (
    <div className={`theme-${tool.category}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="hero-dots border-b border-line bg-accent-soft">
        <div className="wrap py-8 sm:py-12">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link href="/" className="hover:text-ink">Home</Link> <span aria-hidden="true">/</span> <Link href={`/${tool.category}/`} className="hover:text-ink">{cat.title}</Link> <span aria-hidden="true">/</span> <span className="text-ink">{tool.title}</span>
          </nav>
          <div className="mt-5 flex animate-fade-up items-start gap-4 sm:gap-5">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent text-onaccent shadow-card sm:h-16 sm:w-16"><ToolIcon name={tool.icon} className="h-8 w-8" /></span>
            <div>
              <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl">{tool.title}</h1>
              <p className="mt-2 max-w-2xl text-base text-ink/75 sm:text-lg">{tool.short}</p>
              <p className="mt-1 text-xs text-muted">Reviewed and last updated <time dateTime={tool.updated}>{formatDate(tool.updated)}</time>. <Link href="/how-we-test/" className="underline hover:text-ink">How we test our tools</Link></p>
              <ul className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
                {[['shield', 'Runs in your browser'], ['user', 'No sign-up'], ['bolt', 'Free, no watermark']].map(([i, t]) => (
                  <li key={t} className="flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 text-ink/80 shadow-sm"><ToolIcon name={i} className="h-3.5 w-3.5 text-accent" />{t}</li>
                ))}
                <li><ToolPrefs href={tool.href} /></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap">
        <section aria-label={`${tool.title} workspace`} className="-mt-px py-8 sm:py-10">
          <div className="rounded-3xl border border-line border-t-4 border-t-accent bg-surface p-4 shadow-card sm:p-7"><ToolLoader id={`${tool.category}/${tool.slug}`} /></div>
          <p className="mt-3 text-center text-xs text-muted">Something not working? <Link className="underline hover:text-ink" href="/contact/">Tell us</Link>. Your files are never uploaded, so we cannot see them.</p>
        </section>
        <AdSlot />
        <section aria-labelledby="howto" className="mt-4">
          <h2 id="howto" className="mb-4 font-display text-2xl font-bold">How to use {tool.title}</h2>
          <ol className="grid gap-4 md:grid-cols-3">{tool.steps.map((t, i) => (<li key={i} className="relative rounded-2xl border border-line bg-surface p-5"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent font-display font-extrabold text-onaccent">{i + 1}</span><p className="mt-3 text-sm leading-relaxed text-ink/85">{t}</p></li>))}</ol>
        </section>
        <div className="mt-8 grid gap-12 xl:grid-cols-[minmax(0,44rem)_240px] xl:justify-center">
          <article className="article min-w-0">
            {tool.sections.map((s) => (<section key={s.h}><h2 id={slug(s.h)}>{s.h}</h2>{s.p.map((t, i) => <p key={i}>{t}</p>)}</section>))}
            <h2 id="faq">Questions and answers</h2>
            <div className="divide-y divide-line rounded-2xl border border-line font-sans">
              {tool.faq.map((f) => (
                <details key={f.q} className="group px-5 py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold marker:hidden">{f.q}<ToolIcon name="chevron" className="h-5 w-5 shrink-0 text-accent transition-transform group-open:rotate-180" /></summary>
                  <p className="!mb-0 mt-3 !font-sans !text-base !leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </article>
          <aside className="hidden xl:block"><Toc items={toc} /></aside>
        </div>
        {together.length > 0 && (<Reveal className="mt-20">
          <h2 className="mb-5 font-display text-2xl font-bold">Often used together</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{together.map((t) => (<li key={t.href}><ToolCard tool={t} /></li>))}</ul>
        </Reveal>)}
        {more.length > 0 && (<Reveal className="mt-14">
          <h2 className="mb-5 font-display text-2xl font-bold">More {cat.title.toLowerCase()}</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{more.map((t) => (<li key={t.href}><ToolCard tool={t} /></li>))}</ul>
        </Reveal>)}
      </div>
    </div>
  );
}
