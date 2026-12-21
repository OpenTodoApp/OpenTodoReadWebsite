// The blog's RSS feed, newest first.
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { publishedPosts } from '../../lib/blog';

export async function GET(context: APIContext) {
  const posts = await publishedPosts();
  return rss({
    title: 'OpenTodo Read',
    description: 'News, releases and ideas from OpenTodo Read, the reader of the OpenTodo ecosystem.',
    site: context.site!,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.summary, link: `/blog/${p.id}/`, pubDate: p.data.publishedAt })),
  });
}
