'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import ToolIcon from './ToolIcon';
import CommandSearch from './CommandSearch';
import ThemeToggle from './ThemeToggle';
import { site } from '@/config/site';

export default function Header({ nav }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(null);
  const [mobile, setMobile] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(null);
  const [search, setSearch] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mac, setMac] = useState(false);
  const timer = useRef(null);
  const ref = useRef(null);
  const all = useMemo(() => nav.flatMap((c) => c.tools), [nav]);

  useEffect(() => { setOpen(null); setMobile(false); setSearch(false); }, [pathname]);
  useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform || ''));
    const onScroll = () => setScrolled(window.scrollY > 8);
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearch((s) => !s); }
      if (e.key === 'Escape') { setOpen(null); setMobile(false); }
    };
    const onDown = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(null); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onDown); };
  }, []);
  useEffect(() => { document.body.style.overflow = mobile ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [mobile]);

  const hover = (key) => { clearTimeout(timer.current); setOpen(key); };
  const leave = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(null), 160); };
  const link = 'rounded-lg px-3 py-2 text-sm font-semibold text-ink/80 transition-colors hover:bg-mist hover:text-ink';

  return (
    <header ref={ref} className={`sticky top-0 z-50 bg-page/95 backdrop-blur transition-shadow duration-200 ${scrolled ? 'shadow-card' : 'border-b border-line'}`} onMouseLeave={leave} onMouseEnter={() => clearTimeout(timer.current)}>
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 font-display text-xl font-extrabold tracking-tight"><Logo /> {site.name}</Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((c) => (
            <div key={c.key} onMouseEnter={() => hover(c.key)}>
              <button type="button" aria-haspopup="true" aria-expanded={open === c.key} aria-controls={`mega-${c.key}`}
                      onClick={() => setOpen(open === c.key ? null : c.key)}
                      className={`${link} flex items-center gap-1 ${open === c.key ? 'bg-mist text-ink' : ''}`}>
                {c.title}<ToolIcon name="chevron" className={`h-4 w-4 transition-transform ${open === c.key ? 'rotate-180' : ''}`} />
              </button>
            </div>
          ))}
          <Link href="/tools/" className={link} onMouseEnter={() => setOpen(null)}>All tools</Link>
          <Link href="/guides/" className={link} onMouseEnter={() => setOpen(null)}>Guides</Link>
          <Link href="/about/" className={link} onMouseEnter={() => setOpen(null)}>About</Link>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button type="button" onClick={() => setSearch(true)} className="hidden min-h-[40px] items-center gap-2 rounded-xl border border-line bg-mist px-3 text-sm text-muted transition hover:border-ink/25 sm:flex">
            <ToolIcon name="search" className="h-4 w-4" /> Search tools <kbd className="rounded border border-line bg-surface px-1.5 text-xs">{mac ? '⌘ K' : 'Ctrl K'}</kbd>
          </button>
          <button type="button" onClick={() => setSearch(true)} aria-label="Search tools" className="flex h-10 w-10 items-center justify-center rounded-xl border border-line sm:hidden"><ToolIcon name="search" className="h-5 w-5" /></button>
          <button type="button" onClick={() => setMobile((m) => !m)} aria-label={mobile ? 'Close menu' : 'Open menu'} aria-expanded={mobile} className="flex h-10 w-10 items-center justify-center rounded-xl border border-line lg:hidden"><ToolIcon name={mobile ? 'close' : 'menu'} className="h-5 w-5" /></button>
        </div>
      </div>

      {/* desktop mega menus */}
      {nav.map((c) => open === c.key && (
        <div key={c.key} id={`mega-${c.key}`} className={`theme-${c.key} absolute left-0 right-0 top-full hidden animate-mega border-t border-line bg-surface shadow-lift lg:block`}>
          <div className="wrap grid grid-cols-[280px_1fr] gap-8 py-6">
            <div className="rounded-2xl bg-accent p-6 text-onaccent">
              <p className="font-display text-xl font-bold">{c.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-onaccent/85">{c.description}</p>
              <Link href={`/${c.key}/`} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-surface px-4 py-2.5 text-sm font-semibold text-accent-dark transition hover:bg-sun hover:text-[#0B1220]">View all {c.tools.length} tools <ToolIcon name="arrow" className="h-4 w-4" /></Link>
            </div>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
              {c.tools.map((t) => (
                <li key={t.href}>
                  <Link href={t.href} className="mega-item">
                    <span className="tile h-10 w-10"><ToolIcon name={t.icon} className="h-5 w-5" /></span>
                    <span className="min-w-0"><span className="block text-sm font-semibold">{t.title}</span><span className="line-clamp-1 text-xs text-muted">{t.short}</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}

      {/* mobile drawer */}
      {mobile && (
        <div className="fixed inset-x-0 bottom-0 top-16 z-40 animate-fade-in overflow-y-auto bg-surface lg:hidden">
          <div className="wrap space-y-2 py-4">
            {nav.map((c) => (
              <div key={c.key} className={`theme-${c.key} rounded-2xl border border-line`}>
                <button type="button" aria-expanded={mobileOpen === c.key} onClick={() => setMobileOpen(mobileOpen === c.key ? null : c.key)} className="flex w-full items-center justify-between px-4 py-4 text-left font-display text-lg font-bold">
                  <span className="flex items-center gap-3"><span className="h-3 w-3 rounded-full bg-accent" />{c.title}</span>
                  <ToolIcon name="chevron" className={`h-5 w-5 transition-transform ${mobileOpen === c.key ? 'rotate-180' : ''}`} />
                </button>
                {mobileOpen === c.key && (
                  <ul className="animate-fade-in border-t border-line p-2">
                    {c.tools.map((t) => (<li key={t.href}><Link href={t.href} className="mega-item"><span className="tile h-9 w-9"><ToolIcon name={t.icon} className="h-5 w-5" /></span><span className="self-center text-sm font-semibold">{t.title}</span></Link></li>))}
                    <li><Link href={`/${c.key}/`} className="block px-3 py-3 text-sm font-semibold text-accent-dark">View all {c.title.toLowerCase()} &rarr;</Link></li>
                  </ul>
                )}
              </div>
            ))}
            <Link href="/tools/" className="block rounded-2xl border border-line px-4 py-4 font-display text-lg font-bold">All tools</Link>
            <Link href="/guides/" className="block rounded-2xl border border-line px-4 py-4 font-display text-lg font-bold">Guides</Link>
            <Link href="/about/" className="block rounded-2xl border border-line px-4 py-4 font-display text-lg font-bold">About</Link>
            <Link href="/contact/" className="block rounded-2xl border border-line px-4 py-4 font-display text-lg font-bold">Contact</Link>
          </div>
        </div>
      )}
      <CommandSearch open={search} onClose={() => setSearch(false)} tools={all} />
    </header>
  );
}
