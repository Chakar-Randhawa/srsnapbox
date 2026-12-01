import GuideCard from '@/components/GuideCard';
import PageHeader from '@/components/PageHeader';
import { guides } from '@/content/guides';

export const metadata = { title: 'Guides', description: 'Practical guides on compressing and merging PDFs, redacting documents, removing photo location data, fixing JSON and choosing strong passwords.', alternates: { canonical: '/guides/' } };

export default function Guides() {
  return (
    <>
      <PageHeader sub="Plain explanations and step-by-step help for the jobs these tools are used for.">Guides</PageHeader>
      <div className="wrap py-12">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{guides.map((g) => (<li key={g.slug}><GuideCard guide={g} /></li>))}</ul>
        <p className="mt-10 text-sm text-muted">Prefer a feed reader? Subscribe to the <a className="font-semibold text-brand underline" href="/feed.xml">RSS feed</a>.</p>
      </div>
    </>
  );
}
