import { notFound } from 'next/navigation';
import ToolSearch from '@/components/ToolSearch';
import ToolIcon from '@/components/ToolIcon';
import { categories, toolsIn, lite } from '@/tools/registry';

export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(categories).map((category) => ({ category })); }

export async function generateMetadata({ params }) {
  const { category } = await params;
  const c = categories[category];
  return c ? { title: c.title, description: c.description, alternates: { canonical: `/${category}/` } } : {};
}

export default async function CategoryPage({ params }) {
  const { category } = await params;
  const c = categories[category];
  if (!c) notFound();
  const tools = toolsIn(category).map(lite);
  return (
    <div className={`theme-${category}`}>
      <section className="hero-dots bg-accent text-onaccent">
        <div className="wrap flex flex-col gap-6 py-12 sm:py-16 md:flex-row md:items-center md:justify-between">
          <div className="animate-fade-up">
            <p className="text-sm font-semibold uppercase tracking-wider text-onaccent/75">{tools.length} free tools</p>
            <h1 className="mt-2 text-4xl font-extrabold sm:text-6xl">{c.title}</h1>
            <p className="mt-3 max-w-xl text-lg text-onaccent/85">{c.description}</p>
          </div>
          <ToolIcon name={tools[0].icon} className="hidden h-32 w-32 shrink-0 animate-floaty text-onaccent/25 md:block" />
        </div>
      </section>
      <div className="wrap py-10 sm:py-14"><ToolSearch tools={tools} /><p className="mt-12 max-w-3xl text-base leading-relaxed text-ink/80">{c.intro}</p></div>
    </div>
  );
}
