import { site } from '@/config/site';
import { tools, categories } from '@/tools/registry';
import { CONTENT_UPDATED } from '@/config/dates';
import { guides } from '@/content/guides';
export const dynamic = 'force-static';
export default function sitemap() {
  const pages = ['/', ...Object.keys(categories).map((c) => `/${c}/`), '/tools/', '/guides/', ...guides.map((g) => `/guides/${g.slug}/`), '/how-we-test/', '/changelog/', '/about/', '/contact/', '/privacy-policy/', '/terms-of-service/', ...tools.map((t) => t.href)];
  return pages.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date(CONTENT_UPDATED) }));
}
