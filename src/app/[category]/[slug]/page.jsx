import { notFound } from 'next/navigation';
import ToolLayout from '@/components/ToolLayout';
import { tools, getTool } from '@/tools/registry';

export const dynamicParams = false;
export function generateStaticParams() { return tools.map((t) => ({ category: t.category, slug: t.slug })); }

export async function generateMetadata({ params }) {
  const { category, slug } = await params;
  const t = getTool(category, slug);
  if (!t) return {};
  const long = `${t.title}: Free and Private`;
  const title = long.length + 12 <= 66 ? long : t.title; // keep the full title, with the site name, under about 70 characters
  return { title, description: t.description, keywords: t.keywords, alternates: { canonical: t.href }, openGraph: { title, description: t.description, url: t.href, type: 'website', images: [{ url: `/og/${t.slug}.png`, width: 1200, height: 630, alt: t.title }] }, twitter: { card: 'summary_large_image', title, description: t.description, images: [`/og/${t.slug}.png`] } };
}

export default async function ToolPage({ params }) {
  const { category, slug } = await params;
  const tool = getTool(category, slug);
  if (!tool) notFound();
  return <ToolLayout tool={tool} />;
}
