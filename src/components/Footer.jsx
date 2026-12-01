import Link from 'next/link';
import Logo from './Logo';
import ToolIcon from './ToolIcon';
import { site } from '@/config/site';
import { nav } from '@/tools/registry';

export default function Footer() {
  return (
    <footer className="mt-28 bg-navy text-white/80">
      <div className="wrap grid gap-12 py-16 lg:grid-cols-[1.3fr_1fr_1fr_1fr_0.8fr]">
        <div>
          <Link href="/" className="flex items-center gap-2.5 font-display text-2xl font-extrabold tracking-tight text-white"><Logo className="h-9 w-9" /> {site.name}</Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">Free PDF and image tools that run entirely in your browser. Your files are never uploaded, there is nothing to sign up for, and results carry no watermark.</p>
          <ul className="mt-6 space-y-2.5 text-sm">
            {[['shield', 'Files stay on your device'], ['user', 'No account or sign-up'], ['bolt', 'Free, with no daily limits']].map(([i, t]) => (
              <li key={t} className="flex items-center gap-2.5"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-sun"><ToolIcon name={i} className="h-4 w-4" /></span>{t}</li>
            ))}
          </ul>
        </div>
        {nav.map((c) => (
          <div key={c.key}>
            <h2 className="font-display text-base font-bold text-white"><Link href={`/${c.key}/`} className="hover:text-sun">{c.title}</Link></h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {c.tools.map((t) => (<li key={t.href}><Link href={t.href} className="transition-colors hover:text-white hover:underline">{t.title}</Link></li>))}
            </ul>
          </div>
        ))}
        <div>
          <h2 className="font-display text-base font-bold text-white">Company</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/tools/" className="hover:text-white hover:underline">All tools</Link></li>
            <li><Link href="/guides/" className="hover:text-white hover:underline">Guides</Link></li>
            <li><Link href="/how-we-test/" className="hover:text-white hover:underline">How we test</Link></li>
            <li><Link href="/changelog/" className="hover:text-white hover:underline">Changelog</Link></li>
            <li><Link href="/about/" className="hover:text-white hover:underline">About</Link></li>
            <li><Link href="/contact/" className="hover:text-white hover:underline">Contact</Link></li>
            <li><Link href="/privacy-policy/" className="hover:text-white hover:underline">Privacy Policy</Link></li>
            <li><Link href="/terms-of-service/" className="hover:text-white hover:underline">Terms of Service</Link></li>
          </ul>
          <p className="mt-6 text-xs text-white/55">Found a problem?<br /><a className="text-white/80 underline" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a></p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Files are processed in your browser. {site.adsenseClient ? 'This site is supported by advertising.' : ''}</p>
        </div>
      </div>
    </footer>
  );
}
