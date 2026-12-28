// Pictures for the pages of the app's guide, which has none: in the app the screen is beside the page. A picture goes
// after the section of that number, 0 being what comes before the first heading: the same in English and Italian, whose
// pages have the same sections (the app's tests check it). `learn`: the cases of Learn, in English, that go on from there.
import type { Lang } from '../i18n';

export interface GuideShot { after: number; shot: string; /** Where it is cropped around when small, as in Learn. */ focus: number; alt: Record<Lang, string>; /** What the page does not say. */ caption?: Record<Lang, string> }
export const GUIDE_SHOTS: Record<string, { shots: GuideShot[]; learn: string[] }> = {
  listen: {
    shots: [
      { after: 0, shot: 'wide-podcasts', focus: 40, alt: {
        en: 'Podcasts: the episode to go on with beside its cover, another half heard, then the covers of six podcasts',
        it: 'Podcast: l’episodio da proseguire accanto alla sua copertina, un altro a metà, poi le copertine di sei podcast' } },
      { after: 1, shot: 'wide-episode', focus: 0, alt: {
        en: 'An episode: its cover and the player on the left, and what is said on the right, with who speaks and when',
        it: 'Un episodio: la copertina e il lettore a sinistra, e a destra quello che viene detto, con chi parla e quando' }, caption: {
        en: 'When a podcast publishes what is said, it is beside the cover: press a paragraph to hear it from there.',
        it: 'Quando un podcast pubblica quello che viene detto, lo trovi accanto alla copertina: premi un paragrafo per ascoltarlo da lì.' } },
      { after: 2, shot: 'wide-podcast', focus: 40, alt: {
        en: 'The page of a podcast: its cover, what it says of itself, the button Listen, and its episodes with a check on those heard',
        it: 'La pagina di un podcast: la copertina, che cosa dice di sé, il pulsante per ascoltare, e gli episodi con un segno su quelli già sentiti' } },
    ],
    learn: ['read-a-podcast', 'a-podcast-for-the-tram', 'long-podcasts-at-the-weekend'],
  },
  library: {
    shots: [
      { after: 0, shot: 'wide-library', focus: 60, alt: {
        en: 'The Library: what was touched today and yesterday, each article with its state, such as To read, Started or Read',
        it: 'La Libreria: quello che hai toccato oggi e ieri, ogni articolo con il suo stato, come Da leggere, Iniziato o Letto' } },
      { after: 1, shot: 'wide-memory', focus: 60, alt: {
        en: 'What was kept: categories and collections by name, three highlighted sentences and the last articles kept',
        it: 'I conservati: categorie e raccolte per nome, tre frasi sottolineate e gli ultimi articoli conservati' } },
    ],
    learn: ['find-what-you-read', 'a-decision-that-takes-months'],
  },
  sources: { shots: [], learn: ['a-site-without-a-feed', 'a-newsletter-you-pay-for'] },
  newsletters: { shots: [], learn: ['a-newsletter-you-pay-for'] },
};
