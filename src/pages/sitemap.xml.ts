import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const site = (context.site?.toString() ?? 'https://nicetizi.mom').replace(/\/$/, '');
  const lastmod = new Date('2026-12-13T00:00:00.000Z').toISOString();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${site}/sitemap-0.xml</loc>
    <lastmod>${lastmod}</lastmod>
  </sitemap>
</sitemapindex>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
