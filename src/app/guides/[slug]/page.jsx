import Link from 'next/link';
import { notFound } from 'next/navigation';
import Toc from '@/components/Toc';
import ToolCard from '@/components/ToolCard';
import GuideCard from '@/components/GuideCard';
import ToolIcon from '@/components/ToolIcon';
import { guides, getGuide } from '@/content/guides';
import { tools, lite } from '@/tools/registry';
import { site } from '@/config/site';
import { formatDate } from '@/config/dates';

export const dynamicParams = false;
export function generateStaticParams() { return guides.map((g) => ({ slug: g.slug })); }
const slug = (h) => h.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export async function generateMetadata({ params }) {
  const { slug: s } = await params;
  const g = getGuide(s);
  if (!g) return {};
  const url = `/guides/${g.slug}/`;
  return { title: g.title, description: g.description, alternates: { canonical: url }, openGraph: { title: g.title, description: g.description, url, type: 'article', publishedTime: g.date, modifiedTime: g.updated || g.date, images: [{ url: '/og.png', width: 1200, height: 630, alt: g.title }] }, twitter: { card: 'summary_large_image', title: g.title, description: g.description, images: ['/og.png'] } };
}

export default async function GuidePage({ params }) {
  const { slug: s } = await params;
  const g = getGuide(s);
  if (!g) notFound();
  const used = g.tools.map((t) => tools.find((x) => x.slug === t)).filter(Boolean).map(lite);
  const others = guides.filter((x) => x.slug !== g.slug).slice(0, 3);
  const toc = [...g.sections.map((x) => ({ id: slug(x.h), h: x.h })), ...(g.faq ? [{ id: 'faq', h: 'Quick answers' }] : [])];
  const ld = [
    { '@context': 'https://schema.org', '@type': 'Article', headline: g.title, description: g.description, datePublished: g.date, dateModified: g.updated || g.date, mainEntityOfPage: `${site.url}/guides/${g.slug}/`, image: `${site.url}/og.png`, author: { '@type': 'Organization', name: site.name, url: site.url }, publisher: { '@type': 'Organization', name: site.name, url: site.url } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: site.url }, { '@type': 'ListItem', position: 2, name: 'Guides', item: `${site.url}/guides/` }, { '@type': 'ListItem', position: 3, name: g.title, item: `${site.url}/guides/${g.slug}/` }] },
    ...(g.faq ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: g.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : []),
  ];
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="hero-dots border-b border-line bg-mist/60">
        <div className="wrap py-10 sm:py-14">
          <nav aria-label="Breadcrumb" className="text-sm text-muted"><Link href="/" className="hover:text-ink">Home</Link> <span aria-hidden="true">/</span> <Link href="/guides/" className="hover:text-ink">Guides</Link></nav>
          <h1 className="mt-4 max-w-3xl animate-fade-up text-3xl font-extrabold leading-tight sm:text-5xl">{g.title}</h1>
          <p className="mt-3 max-w-2xl text-lg text-ink/70">{g.description}</p>
          <p className="mt-3 text-sm text-muted">By the {site.name} team &middot; <time dateTime={g.date}>{formatDate(g.date)}</time> &middot; {g.readMinutes} min read &middot; <Link href="/how-we-test/" className="underline hover:text-ink">How we check our work</Link></p>
        </div>
      </section>
      <div className="wrap mt-10 grid gap-12 xl:grid-cols-[minmax(0,44rem)_240px] xl:justify-center">
        <article className="article min-w-0">
          {g.sections.map((x) => (
            <section key={x.h}><h2 id={slug(x.h)}>{x.h}</h2>
              {x.p.map((p, i) => (typeof p === 'string' ? <p key={i}>{p}</p> : <pre key={i} className="my-4 overflow-x-auto rounded-xl border border-line bg-mist p-4 font-mono text-[13px] leading-relaxed">{p.code}</pre>))}
            </section>
          ))}
          {g.faq && (<><h2 id="faq">Quick answers</h2>
            <div className="divide-y divide-line rounded-2xl border border-line font-sans">{g.faq.map((f) => (<details key={f.q} className="group px-5 py-4"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold marker:hidden">{f.q}<ToolIcon name="chevron" className="h-5 w-5 shrink-0 text-accent transition-transform group-open:rotate-180" /></summary><p className="!mb-0 mt-3 !font-sans !text-base !leading-relaxed text-muted">{f.a}</p></details>))}</div></>)}
        </article>
        <aside className="hidden xl:block"><Toc items={toc} /></aside>
      </div>
      <div className="wrap">
        {used.length > 0 && (<section className="mt-16"><h2 className="mb-5 font-display text-2xl font-bold">Tools mentioned in this guide</h2><ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{used.map((t) => (<li key={t.href}><ToolCard tool={t} /></li>))}</ul></section>)}
        <section className="mt-16"><h2 className="mb-5 font-display text-2xl font-bold">More guides</h2><ul className="grid gap-5 md:grid-cols-3">{others.map((x) => (<li key={x.slug}><GuideCard guide={x} /></li>))}</ul></section>
      </div>
    </div>
  );
}
