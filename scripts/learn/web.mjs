// The rest of the made-up web, for the cases where something out there changes or is looked for: a shop with a price, a
// search engine with sites it knows, a blog with ten years of articles, the same news in three papers, and a folder in a cloud.
import { site } from './sample.mjs';

const HOUR = 3600e3;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const slugOf = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const html = (title, body, head = '') => ({ type: 'text/html; charset=utf-8', body: `<!doctype html><html lang="en"><head><title>${esc(title)}</title>${head}</head><body>${body}</body></html>` });
const feed = (name, about, at, items) => ({
  type: 'application/rss+xml',
  body: `<?xml version="1.0"?><rss version="2.0"><channel><title>${esc(name)}</title><link>${at}/</link><description>${esc(about)}</description>${items.map(([hours, title, text]) => `<item><title>${esc(title)}</title><link>${at}/${slugOf(title)}</link><guid>${at}/${slugOf(title)}</guid><pubDate>${new Date(Date.now() - hours * HOUR).toUTCString()}</pubDate><description>${esc(`<p>${text}</p>`)}</description></item>`).join('')}</channel></rss>`,
});

/** A shop that says its price to search engines, as shops do. */
export const SHOP = { slug: 'lamp-room', name: 'Moth, a desk lamp', price: '49.00' };
const shop = () => html(SHOP.name, `<main><h1>${SHOP.name}</h1><p>€${SHOP.price}</p><p>A steel lamp with one joint and a shade the size of a saucer. It stands on a base that holds two pencils.</p><p>In stock. Delivered in three days.</p></main>`,
  `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Product', name: SHOP.name, offers: { '@type': 'Offer', price: SHOP.price, priceCurrency: 'EUR', availability: 'https://schema.org/InStock' } })}</script>`);

/** Sites on one subject, a page that recommends them, and what a search on that subject finds this week. */
export const SUBJECT = 'balcony tomatoes';
const GARDENS = [
  { slug: 'pots-and-rain', name: 'Pots and Rain', about: 'Vegetables on a balcony that faces west.', items: [[20, 'Balcony tomatoes, planted deep', 'Bury the stem up to the first leaves. It makes roots all the way.'], [190, 'How much water a pot loses in July', 'Two litres a day, on the windy side.'], [430, 'The pot matters more than the soil', 'Ten litres for each tomato, and holes at the bottom.'], [900, 'A balcony plan for the spring', 'What goes where, drawn on squared paper.']] },
  { slug: 'tomato-diary', name: 'Tomato Diary', about: 'Nine balcony tomatoes, one page a week.', items: [[44, 'Which tomatoes stay small enough for a balcony', 'Four of the nine did.'], [212, 'Week 31: the first red one', 'It lasted a minute.'], [380, 'Week 30: aphids', 'Water, a drop of soap, and patience.'], [548, 'Week 29: wind', 'We tied everything to the rail.']] },
  { slug: 'fourth-balcony', name: 'The Fourth Balcony', about: 'Growing food above a tram stop.', items: [[70, 'Tomatoes and bees on the fourth floor', 'They come up, if there is something in flower.'], [500, 'Basil under the tomatoes', 'It likes the shade more than you think.'], [1300, 'What we stopped growing', 'Pumpkins, mostly.']] },
  { slug: 'the-seed-tin', name: 'The Seed Tin', about: 'Seeds, kept and swapped.', items: [[110, 'Keep the seeds of your best tomato', 'Rinse, dry on paper, write the year.'], [800, 'Old balcony varieties worth a pot', 'Six of them, with who still sells them.'], [1500, 'How long seeds last in a drawer', 'Longer than the packet says.']] },
];
const LIST = { slug: 'allotment-weekly', name: 'Allotment Weekly' };
/** Pages the engine finds this week; Read opens each. */
const PAGES = [
  ['the-seed-tin', 30, 'Balcony tomatoes that shrug off blight', ['We grew seven kinds of balcony tomatoes through the wettest June in years. Two never had a spot on them.', 'Both are small, both are red, and one of them you can find in any garden centre.']],
  ['fourth-balcony', 52, 'Three balcony tomatoes for a north wall', ['A north wall gets four hours of sun in June. These three balcony tomatoes made do with it, and one gave more than its cousin in the south.']],
  ['tomato-diary', 75, 'What we feed our balcony tomatoes', ['Nothing for the first month, then half of what the bottle says, each Sunday. Our balcony tomatoes have been darker and slower since, and taste of more.']],
];
/** A SearXNG of one's own. */
const engine = (query) => {
  const sites = [...GARDENS, LIST].map((g) => site(g.slug));
  const results = /^best /.test(query)
    ? [{ url: `${site(LIST.slug)}/blogs-we-read`, title: 'The balcony blogs we read' }]
    : / blog$/.test(query)
      ? sites.slice(0, 3).map((url) => ({ url, title: url }))
      : PAGES.map(([slug, hours, title]) => ({ url: `${site(slug)}/${slugOf(title)}`, title, publishedDate: new Date(Date.now() - hours * HOUR).toISOString() }));
  return { type: 'application/json', body: JSON.stringify({ query, results }) };
};

/** A blog that wrote about a bridge each week for years; its feed gives the newest ten, and the older ones by the page. */
export const BRIDGES = { slug: 'a-bridge-a-week', name: 'A Bridge a Week' };
const KINDS = ['footbridge', 'railway bridge', 'old stone bridge', 'drawbridge', 'swing bridge', 'covered bridge', 'suspension bridge'];
const PLACES = ['behind the mill', 'at the harbour', 'that nobody crosses', 'with a house on it', 'over the dry river', 'by the market', 'the flood took twice', 'painted every spring', 'at the border', 'between two schools', 'that sings in the wind'];
const bridges = Array.from({ length: 58 }, (_, i) => [i * 24 * 61 + 26, `The ${KINDS[i % 7]} ${PLACES[i % 11]}`, `Built by people who had never built one. We measured it, crossed it both ways and asked who looks after it. It is number ${58 - i} on our map.`]);
const bridge = (pathname, params) => {
  const from = (Math.max(1, Number(params.get('paged'))) - 1) * 10;
  if (pathname === '/feed.xml') return from < bridges.length ? feed(BRIDGES.name, 'One bridge a week, crossed on foot.', site(BRIDGES.slug), bridges.slice(from, from + 10)) : undefined;
  const found = bridges.find(([, title]) => `/${slugOf(title)}` === pathname);
  return found && html(found[1], `<article><h1>${found[1]}</h1><p>${found[2]}</p></article>`);
};

/** The same news in three papers, each with words of its own. */
const TRAM = [
  ['city-wire', 'City Wire', 9, 'Tram line 3 closes for six weeks from January 11', 'Tram line 3 closes for six weeks from January 11, the city says. The rails between the harbour and the station are being replaced, and buses run every eight minutes in place of the trams.'],
  ['morning-tram', 'The Morning Tram', 8, 'Six weeks without tram line 3 from January 11', 'Six weeks without tram line 3: from January 11 the rails between the harbour and the station are being replaced. Buses run every eight minutes in place of the trams, the city says.'],
  ['station-street', 'Station Street', 7, 'Tram line 3 closed for six weeks: buses from January 11', 'Tram line 3 is closed for six weeks from January 11. Between the harbour and the station the rails are being replaced, and buses run every eight minutes in place of the trams.'],
];
export const PAPERS = TRAM.map((t) => t[0]);

/** What a paper wrote at first, and what the page says now. */
export const EDIT = { done: false, slug: 'river-desk', name: 'The River Desk', title: 'The river will peak on Thursday night' };
const EDITED = [
  ['The river is expected to peak on Thursday night at 4.2 metres, twenty centimetres below the wall at the old fish market.', 'The river is expected to peak on Friday morning at 4.6 metres, twenty centimetres above the wall at the old fish market.'],
  ['The city has closed the riverside path between the two bridges. The underpass at the station stays open.', 'The city has closed the riverside path between the two bridges, and the underpass at the station.'],
  ['Sandbags are at the fire station, ten for each house, with proof of address.'],
  ['The last time the water came this high was in 2013, when the market moved to the church for a week.'],
];

/** A long one, to read by the page. */
export const NIGHT = 'A night at the lock';
const LONG_READ = [
  'The lock keeper starts at ten in the evening, when the last ferry has gone and the canteen turns off its lights. Her name is on a card in the window, under the names of the four who had the job before her. The oldest card is from 1951.',
  'There is little to do before midnight. She writes down the level of the water on both sides, oils the wheel of the small gate, and makes a pot of tea that has to last until the first barge.',
  'The barge is called Patience and carries gravel. It has come through here at twenty past twelve on every working night for eleven years, and in all that time she has met its captain once, at a wedding.',
  'They talk by lamp. One long flash means that the lock is ready, two short ones that it is not. There is a radio on the wall, and both of them know how it works.',
  'A lock is a simple thing. You let the boat in, close the door behind it, and wait for the water to do what water does. It takes nine minutes when the river is low and fourteen when it is high, and no engine makes it faster.',
  'Visitors ask her whether it is boring. She says that nine minutes are long only if you look at them. Most nights she looks at the wall instead, where the wet line goes down one stone at a time.',
  'At two the fog comes up from the meadows. You cannot see the far gate then, but you can hear it, because the chain on that side has one link that was mended badly in the seventies. It clicks. She would not let anybody replace it.',
  'The second boat is never the same. Tonight it is a couple who bought a houseboat in the south and are bringing it home with a school atlas. They have been awake since four, and they ask where the shops are.',
  'She gives them half of the tea and tells them about the bend after the poplars, where the map says three metres and the river says one and a half.',
  'By five there is a line of light over the grain silo. The heron arrives, stands on the lower gate and looks at the water as if it had been promised something.',
  'She writes the level again, both sides. It has gone up by two centimetres since the evening, which is nothing, and which is also why somebody has to be here.',
  'The day keeper comes on a bicycle at six, with bread. They say good morning, she says good night, and the card in the window is turned around.',
];

/** The files that arrived in the folder. */
export const CLOUD = new Map();
const cloud = (method, pathname, body) => {
  if (method === 'PROPFIND') return { status: 207, type: 'application/xml', body: '<?xml version="1.0"?><multistatus xmlns="DAV:"/>' };
  if (method === 'PUT') return CLOUD.set(decodeURIComponent(pathname), body), { status: 201, type: 'text/plain', body: '' };
  return CLOUD.has(decodeURIComponent(pathname)) ? { type: 'text/markdown', body: CLOUD.get(decodeURIComponent(pathname)) } : undefined;
};

export function more(url, method = 'GET', sent = '') {
  const { hostname, pathname, searchParams } = new URL(url);
  const slug = hostname.replace('.example', ''), page = pathname.slice(1);
  if (slug === 'cloud.robin') return cloud(method, pathname, sent);
  if (slug === 'search.robin') return engine(searchParams.get('q') ?? '');
  if (slug === SHOP.slug) return shop();
  if (slug === BRIDGES.slug) return bridge(pathname, searchParams);
  if (slug === LIST.slug) return html('The balcony blogs we read', `<h1>The balcony blogs we read</h1><ul>${GARDENS.map((g) => `<li><a href="${site(g.slug)}/">${g.name}</a>: ${g.about}</li>`).join('')}<li><a href="http://a-shop-of-pots.example/">A shop of pots</a></li><li><a href="http://garden-radio.example/">Garden radio</a></li></ul>`);
  if (slug === EDIT.slug) {
    const text = EDITED.map((p) => p[EDIT.done && p[1] ? 1 : 0]).join('</p><p>');
    return page === 'feed.xml' ? feed(EDIT.name, 'Water, weather and the port.', site(slug), [[5, EDIT.title, text], [7, NIGHT, LONG_READ.join('</p><p>')]]) : undefined;
  }
  const paper = TRAM.find((t) => t[0] === slug);
  if (paper) return page === 'feed.xml' ? feed(paper[1], paper[1], site(slug), [[paper[2], paper[3], paper[4]]]) : undefined;
  const garden = GARDENS.find((g) => g.slug === slug);
  if (!garden) return undefined;
  if (page === 'feed.xml') return feed(garden.name, garden.about, site(slug), garden.items);
  const found = PAGES.find(([s, , title]) => s === slug && slugOf(title) === page);
  if (found) return html(found[2], `<article><h1>${found[2]}</h1><time datetime="${new Date(Date.now() - found[1] * HOUR).toISOString()}"></time>${found[3].map((p) => `<p>${p}</p>`).join('')}</article>`, `<meta property="og:site_name" content="${garden.name}"><meta property="article:published_time" content="${new Date(Date.now() - found[1] * HOUR).toISOString()}">`);
  return html(garden.name, `<h1>${garden.name}</h1><p>${garden.about}</p>`, '<link rel="alternate" type="application/rss+xml" href="/feed.xml">');
}
