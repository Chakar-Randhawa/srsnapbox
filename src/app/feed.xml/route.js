import { guides } from '@/content/guides';
import { site } from '@/config/site';

export const dynamic = 'force-static';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function GET() {
  const items = guides.map((g) => `<item><title>${esc(g.title)}</title><link>${site.url}/guides/${g.slug}/</link><guid isPermaLink="true">${site.url}/guides/${g.slug}/</guid><pubDate>${new Date(`${g.date}T00:00:00Z`).toUTCString()}</pubDate><description>${esc(g.description)}</description></item>`).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${esc(site.name)} guides</title><link>${site.url}/guides/</link><description>${esc(site.description)}</description><language>en</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
