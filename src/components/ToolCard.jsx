import Link from 'next/link';
import ToolIcon from './ToolIcon';

export default function ToolCard({ tool }) {
  return (
    <Link href={tool.href} className={`tool-card group theme-${tool.category}`}>
      <span className="tile"><ToolIcon name={tool.icon} className="h-6 w-6" /></span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-[1.05rem] font-bold leading-snug">{tool.title}</span>
        <span className="mt-1 block text-sm leading-relaxed text-muted">{tool.short}</span>
      </span>
      <ToolIcon name="arrow" className="mt-1 h-5 w-5 shrink-0 -translate-x-1 text-accent opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
    </Link>
  );
}
