// The languages of the site: English at the root, Italian under /it/. A link from an Italian page to one in English only
// says so (hreflang).
import { en, type Words } from './en';
import { it } from './it';

export const LANGS = { en: 'English', it: 'Italiano' } as const;
export type Lang = keyof typeof LANGS;
/** The pages that exist in every language, besides the guide. A page of src/pages/it/ is listed here. */
const TRANSLATED = ['/', '/features/', '/run/', '/support/', '/contact/', '/privacy/', '/impressum/'];
const GUIDE = '/docs/guide/';
const WORDS: Record<Lang, Words> = { en, it };

/** The language of an address, and the address without it. */
export const splitLang = (path: string): [Lang, string] => (/^\/it(\/|$)/.test(path) ? ['it', path.slice(3) || '/'] : ['en', path]);
const translated = (path: string) => TRANSLATED.includes(path) || path.startsWith(GUIDE);
/** The same page in another language, where it exists. */
export const inLang = (lang: Lang, path: string): string => (lang === 'it' && translated(path) ? `/it${path}` : path);
/** This page in every language; none for a page in English only. */
export const versionsOf = (path: string) => {
  const page = splitLang(path)[1];
  return translated(page) ? (Object.keys(LANGS) as Lang[]).map((lang) => ({ lang, name: LANGS[lang], href: inLang(lang, page) })) : [];
};
/** What a page needs: its language, its words, its links, and the hreflang of a link that leaves the language. */
export const site = (path: string) => {
  const [lang] = splitLang(path);
  const to = (href: string) => inLang(lang, href);
  // Docs is a page of links in English; in Italian the guide is what there is.
  const nav = (href: string) => (lang !== 'en' && href === '/docs/' ? to(GUIDE) : to(href));
  return { lang, t: WORDS[lang], to, nav, hreflang: (href: string) => (lang !== 'en' && nav(href) === href ? 'en' : undefined) };
};
/** Fills the {placeholders} of a string. */
export const fill = (text: string, values: Record<string, string>) => text.replace(/\{(\w+)\}/g, (all, key) => values[key] ?? all);
