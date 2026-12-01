import ToolCard from '@/components/ToolCard';
import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/Reveal';
import Link from 'next/link';
import YourTools from '@/components/YourTools';
import { nav, liteTools } from '@/tools/registry';

export const metadata = { title: 'All tools', description: 'Every free PDF and image tool on SRSnapBox, in one place.', alternates: { canonical: '/tools/' } };

export default function AllTools() {
  return (
    <>
      <PageHeader sub="Everything on SRSnapBox. Every tool runs in your browser and never uploads your files.">All tools</PageHeader>
      <YourTools tools={liteTools} />
      <div className="wrap space-y-14 py-12">
        {nav.map((c) => (
          <Reveal key={c.key} as="section"><div className={`theme-${c.key}`}>
            <div className="mb-5 flex items-end justify-between gap-4">
              <h2 className="flex items-center gap-3 text-2xl font-bold"><span className="h-4 w-4 rounded-full bg-accent" />{c.title}</h2>
              <Link href={`/${c.key}/`} className="text-sm font-semibold text-accent-dark hover:underline">Open category &rarr;</Link>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{c.tools.map((t) => (<li key={t.href}><ToolCard tool={t} /></li>))}</ul>
          </div></Reveal>
        ))}
      </div>
    </>
  );
}
