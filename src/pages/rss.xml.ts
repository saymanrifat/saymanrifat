import type { APIRoute } from 'astro';
import rss from '@astrojs/rss';
import { posts } from '../lib/posts';
export const GET: APIRoute = async ({ site }) =>
  rss({
    site: site!,
    title: 'Writing by Sayman Rifat',
    description: 'Notes on software, design, and AI.',
    items: (await posts()).map(({ id, data }) => ({
      title: data.title,
      description: data.excerpt,
      pubDate: new Date(data.date),
      link: '/writing/' + id,
      categories: data.tags,
    })),
    trailingSlash: false,
  });
