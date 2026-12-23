import { getCollection } from 'astro:content';
import type { Lang } from '../i18n';

/** The first two sentences of a page of the guide, without its Markdown. */
export function firstWords(body = '') {
  const text = body.trim().split('\n\n')[0].replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*`]/g, '');
  return /^.*?[.?!](?=\s|$)( .*?[.?!](?=\s|$))?/.exec(text)?.[0] ?? text;
}

/** The pages of the guide in a language, in the app's order. */
export const guidePages = async (lang: Lang) => (await getCollection('guide')).filter((p) => p.id.startsWith(`${lang}/`)).sort((a, b) => a.data.order - b.data.order).map((page) => ({ page, slug: page.id.slice(lang.length + 1) }));
export const guidePaths = async (lang: Lang) => {
  const pages = await guidePages(lang);
  return pages.map((p, i) => ({ params: { slug: p.slug }, props: { page: p.page, next: pages[i + 1] } }));
};
