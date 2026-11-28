import type { APIRoute } from 'astro';
import { PRODUCTS } from '../content/products';
import { BLOG_ENTRIES, CHANGELOG_ENTRIES, DOCS_ENTRIES } from '../content/editorial';
import { SITE_URL, buildPath } from '../i18n/utils';

export const GET: APIRoute = () => {
  const subpaths: string[] = [
    '',
    'open-source',
    'docs',
    'blog',
    'changelog',
    'about',
    'contact',
    'privacy',
    'terms',
    ...PRODUCTS.map((p) => `products/${p.slug}`),
    ...DOCS_ENTRIES.map((e) => `docs/${e.slug}`),
    ...BLOG_ENTRIES.map((e) => `blog/${e.slug}`),
    ...CHANGELOG_ENTRIES.map((e) => `changelog/${e.slug}`),
  ];

  const urlsXml = subpaths
    .flatMap((sub) => {
      const arHref = `${SITE_URL}${buildPath('ar', sub)}`;
      const enHref = `${SITE_URL}${buildPath('en', sub)}`;
      return [arHref, enHref].map(
        (loc) => `  <url>
    <loc>${loc}</loc>
    <xhtml:link rel="alternate" hreflang="ar" href="${arHref}" />
    <xhtml:link rel="alternate" hreflang="en" href="${enHref}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${arHref}" />
  </url>`
      );
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlsXml}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
