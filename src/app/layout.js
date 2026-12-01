import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/instrument-sans';
import '@fontsource-variable/source-serif-4';
import './globals.css';
import Script from 'next/script';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import RouteProgress from '@/components/RouteProgress';
import BackToTop from '@/components/BackToTop';
import ToastHost from '@/components/ToastHost';
import { site } from '@/config/site';
import { nav } from '@/tools/registry';

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: free PDF, image and developer tools that run in your browser`, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: './', types: { 'application/rss+xml': '/feed.xml' } },
  openGraph: { siteName: site.name, type: 'website', images: [{ url: '/og.png', width: 1200, height: 630, alt: `${site.name}: free PDF and image tools` }] },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || undefined, other: process.env.NEXT_PUBLIC_BING_VERIFICATION ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_VERIFICATION } : undefined },
};
export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#ffffff' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('snap-theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}" }} />
      </head>
      <body>
        <noscript><style>{'.reveal{opacity:1!important;transform:none!important}'}</style></noscript>
        {site.adsenseClient && (
          <Script async strategy="afterInteractive" crossOrigin="anonymous"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${site.adsenseClient}`} />
        )}
        <a className="skip" href="#main">Skip to content</a>
        <RouteProgress />
        <Header nav={nav} />
        <main id="main">{children}</main>
        <Footer />
        <BackToTop />
        <ToastHost nav={nav} />
      </body>
    </html>
  );
}
