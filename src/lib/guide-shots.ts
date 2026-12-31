// Pictures for the pages of the app's guide, which has none: in the app the screen is beside the page. A picture goes
// after the section of that number, 0 being what comes before the first heading: the same in English and Italian, whose
// pages have the same sections (the app's tests check it). `learn`: the cases of Learn, in English, that go on from there.
import type { Lang } from '../i18n';

export interface GuideShot { after: number; shot: string; /** Where it is cropped around when small, as in Learn. */ focus: number; alt: Record<Lang, string>; /** What the page does not say. */ caption?: Record<Lang, string> }
export const GUIDE_SHOTS: Record<string, { shots: GuideShot[]; learn: string[]; /** What is not out yet, before the page. */ note?: Record<Lang, string> }> = {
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
      { after: 3, shot: 'wide-queue', focus: 60, alt: {
        en: 'Up next: three episodes to hear, 27 minutes in all, and buttons to add what fits in 15, 30 or 60 minutes',
        it: 'La coda: tre episodi da sentire, 27 minuti in tutto, e i pulsanti per aggiungere quello che sta in 15, 30 o 60 minuti' } },
    ],
    learn: ['an-hour-on-foot', 'read-a-podcast', 'a-podcast-for-the-tram', 'long-podcasts-at-the-weekend'],
  },
  library: {
    shots: [
      { after: 0, shot: 'wide-library', focus: 60, alt: {
        en: 'The Library: what was touched today and yesterday, each article with its buttons, the lit one saying where it is',
        it: 'La Libreria: quello che hai toccato oggi e ieri, ogni articolo con i suoi pulsanti, e quello acceso dice dove sta' } },
      { after: 1, shot: 'wide-memory', focus: 60, alt: {
        en: 'What was kept: collections by name, three highlighted sentences and the last articles kept',
        it: 'I conservati: raccolte per nome, tre frasi sottolineate e gli ultimi articoli conservati' } },
    ],
    learn: ['find-what-you-read', 'ten-years-of-a-blog', 'a-decision-that-takes-months'],
  },
  sources: { shots: [], learn: ['a-site-without-a-feed', 'a-price-that-falls', 'ten-years-of-a-blog', 'a-newsletter-you-pay-for'] },
  phone: { shots: [], learn: [], note: {
    en: 'The iPhone app does not have the notifications and the widget described here yet: they come with its next version. Until then, allow notifications in Safari, with Read added to the Home Screen. The Android app has both from 0.12.0.',
    it: 'L’app per iPhone non ha ancora le notifiche e il widget descritti qui: arrivano con la sua prossima versione. Fino ad allora consenti le notifiche in Safari, con Read aggiunto alla schermata Home. L’app per Android li ha dalla 0.12.0.' } },
  five: { shots: [], learn: ['a-morning-in-five', 'back-from-a-holiday'] },
  collections: { shots: [], learn: ['a-decision-that-takes-months'] },
  explore: { shots: [], learn: ['new-sites-on-a-subject'] },
  watchers: { shots: [], learn: ['follow-one-street', 'new-sites-on-a-subject'] },
  deciding: {
    shots: [
      { after: 7, shot: 'wide-edited', focus: 50, alt: {
        en: 'An article on a river, with the two paragraphs that were edited open under its title',
        it: 'Un articolo su un fiume, con i due paragrafi modificati aperti sotto il titolo' } },
    ],
    learn: ['back-from-a-holiday', 'a-long-read-in-the-evening', 'a-manual-in-pdf'],
  },
  services: {
    shots: [
      { after: 0, shot: 'wide-services', focus: 70, alt: {
        en: 'Settings, Other services: Notion, a folder of files and an address of yours, each with Connect',
        it: 'Impostazioni, Altri servizi: Notion, una cartella di file e un tuo indirizzo, ognuno con Collega' } },
    ],
    learn: ['what-you-keep-in-your-notes'],
  },
  newsletters: { shots: [], learn: ['a-newsletter-you-pay-for'] },
};
