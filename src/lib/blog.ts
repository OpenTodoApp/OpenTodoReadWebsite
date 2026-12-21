// The blog's helpers: published posts newest first, dates, labels.
import { getCollection, type CollectionEntry } from 'astro:content';
import { AUTHORS } from './site';

export type Post = CollectionEntry<'blog'>;
export const CATEGORY_LABELS: Record<Post['data']['category'], string> = { news: 'News', releases: 'Releases', development: 'Development', ideas: 'Ideas' };

/** Posts that are not drafts and whose day has come (UTC), newest first. */
export async function publishedPosts(): Promise<Post[]> {
  const today = new Date().toISOString().slice(0, 10);
  const posts = await getCollection('blog', (p) => !p.data.draft && isoDate(p.data.publishedAt) <= today);
  return posts.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime() || a.id.localeCompare(b.id));
}
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);
export const formatDate = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const readingMinutes = (body = '') => Math.max(1, Math.round(body.split(/\s+/).length / 220));
export const authorOf = (p: Post) => AUTHORS[p.data.author as keyof typeof AUTHORS];
