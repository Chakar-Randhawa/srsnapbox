import Link from 'next/link';
import ToolIcon from './ToolIcon';
import { formatDate } from '@/config/dates';

export default function GuideCard({ guide }) {
  return (
    <Link href={`/guides/${guide.slug}/`} className="tool-card group flex-col !items-stretch">
      <span className="text-xs font-semibold text-muted"><time dateTime={guide.date}>{formatDate(guide.date)}</time> &middot; {guide.readMinutes} min read</span>
      <span className="mt-2 block font-display text-lg font-bold leading-snug">{guide.title}</span>
      <span className="mt-2 block text-sm leading-relaxed text-muted">{guide.description}</span>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-dark">Read the guide <ToolIcon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
    </Link>
  );
}
