import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { posts } from '../lib/posts';
import { navigation } from '../lib/config';
export const GET: APIRoute = async ({ site }) => {
  const paths = [
    '/',
    ...navigation.map((n) => n.href),
    '/skills',
    '/experience',
    '/uses',
    ...(await getCollection('work')).map((p) => '/work/' + p.id),
  ];
  const urls = paths.map((path) => '<url><loc>' + new URL(path, site) + '</loc></url>');
  for (const { id, data } of await posts()) {
    urls.push(
      '<url><loc>' +
        new URL('/writing/' + id, site) +
        '</loc><lastmod>' +
        (data.updated ?? data.date) +
        '</lastmod></url>',
    );
  }
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      urls.join('\n') +
      '</urlset>',
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
