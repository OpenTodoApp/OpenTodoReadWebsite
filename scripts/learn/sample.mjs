// The made-up sources behind the pictures of Learn (scripts/learn/shoot.mjs): eight small publications that do not
// exist, with no real person, company or place in them. An article: [hours ago, title, paragraphs].
export const SOURCES = [
  {
    slug: 'warm-house', name: 'The Warm House', folder: 'Home', articles: [
      [5, 'Three winters with a heat pump in a house from 1931', [
        'The house has solid brick walls, tall windows and a cellar that is never quite dry. Everyone we asked said a heat pump would not manage. Three winters later we have the numbers, one reading a day, and they are better than we hoped and worse than the brochure.',
        'Over the first winter the pump gave 3.1 units of heat for each unit of electricity. Over the third it gave 3.6. Nothing about the machine changed. We changed the radiators in two rooms, turned the water down from 50 to 42 degrees, and stopped switching it off at night.',
        'The last change mattered most. A gas boiler likes to rest and then roar. A heat pump likes to walk slowly all day. Once we let it, the rooms stopped swinging between too warm and too cold, and the bill fell by a fifth.',
        'Would we do it again? Yes, but in another order: draughts first, then radiators, then the pump.',
      ]],
      [52, 'What a draught costs in a year', [
        'A gap of three millimetres under a front door does not look like much. Over a winter it lets out about as much heat as leaving a small window open for an hour each day.',
        'We sealed one door, one letterbox and one loft hatch, and wrote down the meter before and after.',
      ]],
    ],
  },
  {
    slug: 'slow-kitchen', name: 'Slow Kitchen', folder: 'Home', articles: [
      [3, 'A loaf that waits for you', [
        'Most bread recipes are written for people who stay at home. This one is written for people who come back late. The dough rests in the fridge for one day or for three, and the only thing that changes is the taste.',
        'Mix it in the evening, fold it twice, and forget it. When you have an hour, bake it.',
      ]],
      [30, 'Beans, salted early', [
        'The old advice says salt makes beans tough. We cooked the same beans six ways, and the ones salted the night before were the softest of all.',
      ]],
    ],
  },
  {
    slug: 'plain-systems', name: 'Plain Systems', folder: 'Work', articles: [
      [7, 'The database that fits in one file', [
        'For four years our whole product has lived in a single file. It is copied every night, opened in a second on any laptop, and has never once needed a meeting.',
        'People ask when we will outgrow it. We did the sums: at the present pace, in about eleven years. Until then every hour we do not spend on running a database is an hour we spend on the product.',
        'There are good reasons to use something larger. Wanting to look like a larger company is not one of them.',
      ]],
      [28, 'Delete the queue first', [
        'When a system is slow, the first idea is to add a queue. Ours had five. We removed four, and the slow part became visible for the first time.',
      ]],
    ],
  },
  {
    slug: 'on-call', name: 'On Call Notes', folder: 'Work', articles: [
      [9, 'What we learned from a year without alerts at night', [
        'We used to wake somebody eleven times a month. Last year it was twice. No new tool did it. We asked of each alert: would you get out of bed for this? If the answer was no, it became a line in the morning report.',
        'The surprise was that problems were found sooner. When everything shouts, nobody listens.',
      ]],
    ],
  },
  {
    slug: 'harbour-post', name: 'The Harbour Post', folder: 'City', articles: [
      [2, 'Council publishes the plan for Harbour Street', [
        'The council has published its plan for Harbour Street. From April the street would have one lane for cars instead of two, a cycle lane on the water side and forty new trees. Deliveries would be allowed until eleven in the morning.',
        'Residents can send their comments until 23 January. A public meeting is planned for 14 January, at seven in the evening, in the old customs house.',
        'The plan replaces the one withdrawn in the summer, which had no space for deliveries and was opposed by most of the shops.',
      ]],
      [26, 'The Saturday market moves for two weeks', [
        'While the square is repaired, the Saturday market will stand along the canal. The council says it will be back in its place on the second Saturday of January.',
      ]],
    ],
  },
  {
    slug: 'two-wheels', name: 'Two Wheels in Town', folder: 'City', articles: [
      [4, 'A cycle lane by the water, at last', [
        'We have asked for it since 2019, and now it is on paper: the new plan gives Harbour Street a cycle lane on the water side, two metres wide and separated from the cars by trees.',
        'Two things are still unclear. Nobody has said what happens at the bridge, where the street narrows. And the lane is closed to bikes during deliveries, which is when most people ride to work. Both are worth a comment before 23 January.',
      ]],
      [40, 'Lights that you never have to charge', [
        'A dynamo costs more than a battery light and is worth it the first evening you forget to charge. We rode four of them through November.',
      ]],
    ],
  },
  {
    slug: 'field-letter', name: 'Field Letter', folder: 'Curious', articles: [
      [6, 'The bird that learned to use the traffic lights', [
        'The crows of one crossing drop their walnuts when the light is red, and collect them when it turns red again. For years this was a story people told. This autumn a class of twelve-year-olds sat by the crossing with notebooks and counted.',
        'In nine days they saw it 214 times. They also saw something nobody had written down: the young birds watch the old ones for weeks before they try.',
        'The teacher says the hardest part was not the counting. It was agreeing on what counts as trying.',
      ]],
      [47, 'How a map lies, politely', [
        'Every map leaves out almost everything. The question is only whether it tells you what it left out.',
      ]],
    ],
  },
  {
    slug: 'the-long-view', name: 'The Long View', folder: 'Curious', articles: [
      [8, 'Why we remember the end of a book and not the middle', [
        'Ask somebody about a book they loved, and they tell you how it begins and how it ends. The middle, where they spent most of their hours, has gone. It is not a failure of attention. Memory keeps edges.',
        'Readers who stop now and then to write one sentence make edges of their own. A month later they remember about twice as much, and mostly the parts beside a sentence of theirs.',
        'The sentence does not have to be good. It has to be yours.',
      ]],
    ],
  },
];

/** What else came in: short pieces that make the day as full as a real one. [source, hours ago, title, first line]. */
export const REST = [
  ['warm-house', 11, 'Which way should a radiator valve turn?', 'A small question we get every week, with a drawing.'],
  ['warm-house', 15, 'Reading your own meter, five minutes a month', 'One number, written on the same day, is enough.'],
  ['warm-house', 19, 'Curtains, shutters or both', 'We measured the window of one bedroom for ten nights.'],
  ['slow-kitchen', 12, 'What to do with half a cabbage', 'Four dinners, none of them soup.'],
  ['slow-kitchen', 16, 'The pan we keep reaching for', 'It is the oldest, the heaviest and the ugliest.'],
  ['slow-kitchen', 21, 'Lemons in winter', 'How to keep a dozen of them for two months.'],
  ['plain-systems', 10, 'Release notes people read', 'Say what changed for them, then stop.'],
  ['plain-systems', 14, 'The cost of a second environment', 'We counted the hours it took from us in a year.'],
  ['plain-systems', 20, 'A checklist for quiet Fridays', 'Nine lines, taped to the wall.'],
  ['on-call', 13, 'Who answers when nobody is on call', 'A small company, a small rota and one honest page.'],
  ['on-call', 18, 'The incident that was a full disk', 'It is always a full disk, until it is not.'],
  ['harbour-post', 11, 'Library opens on Sundays from February', 'From ten to four, with the reading room upstairs.'],
  ['harbour-post', 14, 'Tram line 3 runs late this week', 'Works at the depot until Friday evening.'],
  ['harbour-post', 17, 'The swimming pool is looking for teachers', 'Lessons for children start again in March.'],
  ['harbour-post', 22, 'New bins for the old town', 'They are quieter, the council says.'],
  ['two-wheels', 13, 'Gloves, compared at two degrees', 'Six pairs, forty minutes each.'],
  ['two-wheels', 18, 'A lock is only as good as the stand', 'What we look for before we leave a bike.'],
  ['field-letter', 12, 'Moss on the north side, and other half-truths', 'We walked around two hundred trees.'],
  ['field-letter', 21, 'A pond in a bucket', 'What moved in during the first month.'],
  ['the-long-view', 15, 'Letters that took a year to answer', 'And why nobody minded.'],
  ['the-long-view', 20, 'On doing one thing badly for a long time', 'Some pleasures do not improve, and do not have to.'],
];

/** What was read and kept months ago: [days ago kept, source, title, paragraphs, category, [[quote, note], …]]. */
export const KEPT = [
  [247, 'warm-house', 'Does an old house need new radiators for a heat pump?', [
    'The short answer is: some of them. A heat pump works best when the water in the radiators is lukewarm, and lukewarm water needs a larger surface to warm a room.',
    'There is a simple test you can do before you spend anything. On a cold day, turn the boiler down to 45 degrees and wait until evening. The rooms that stay warm are ready. The rooms that do not need a larger radiator, or less draught.',
    'In most of the houses we visited, two or three rooms out of eight failed the test. Nobody needed to change them all.',
  ], 'Home/Heating', [['On a cold day, turn the boiler down to 45 degrees and wait until evening.', 'Try this in January, before asking for quotes.']]],
  [203, 'plain-systems', 'What a heat pump and a small server have in common', [
    'Both are happiest when they run all day at a low, steady pace, and both are sold by people who show you the peak.',
    'I measured my heat pump at home the way I measure servers at work: not the best hour, but the worst week. In the worst week of February it gave 2.4 units of heat for each unit of electricity. That is the number to plan with.',
  ], 'Home/Heating', [['not the best hour, but the worst week', 'Ask the installer for this number.']]],
  [161, 'warm-house', 'Quotes for a heat pump, and how to read them', [
    'We collected nine quotes for the same old house. The cheapest was half of the dearest, and the difference was rarely the machine. It was the pipes, the electrics and the guess each installer made about the walls.',
    'Ask each of them for one thing: the heat loss of the house, room by room, in writing. Whoever cannot give it to you is guessing.',
  ], 'Home/Heating', []],
  [132, 'warm-house', 'What a heat pump sounds like from next door', [
    'At three metres ours is as loud as a fridge. At the neighbours’ fence, at night, with the wind behind it, you can hear it if you know it is there.',
    'Where you put it matters more than which one you buy. Never in a corner: two walls make it twice as loud.',
  ], 'Home/Heating', []],
  [118, 'plain-systems', 'Backups you have restored are the only ones you have', [
    'A backup is a promise. A restore is the proof. We restore one every first Monday of the month, on a machine that knows nothing, and we time it.',
  ], 'Work/Systems', [['A backup is a promise. A restore is the proof.', '']]],
  [84, 'slow-kitchen', 'One pot, three dinners', [
    'Cook the chickpeas once, on Sunday. On Monday they are a soup, on Tuesday a salad, and on Wednesday, crushed with lemon, something nobody recognises as leftovers.',
  ], 'Home/Cooking', []],
  [55, 'harbour-post', 'City pays part of a new heating system', [
    'From October the city pays a quarter of a new heating system in houses built before 1950. The request comes first, the work after: whoever has already started gets nothing.',
  ], 'Home/Heating', []],
  [47, 'warm-house', 'Insulate the attic before you buy anything', [
    'Warm air goes up and out. In our house the attic floor took one weekend and a few hundred euros, and the heating we needed fell by a sixth. A smaller need means a smaller pump.',
  ], 'Home/Heating', []],
  [39, 'the-long-view', 'The case for writing in the margins', [
    'A clean book is a book nobody has argued with. The notes in the margins are not about the book. They are a letter to the person who will open it in ten years, who is usually you.',
  ], 'Ideas/Reading', [['They are a letter to the person who will open it in ten years, who is usually you.', 'Why I started keeping notes.']]],
];

/** A site without a feed: only a page of news, beside other lists of links. [path, title, days ago, paragraphs]. */
export const SCHOOL = {
  slug: 'old-mill-school', name: 'Old Mill School', news: [
    ['winter-timetable', 'Winter timetable, from 7 January', 1, [
      'From Thursday 7 January the school opens at a quarter past eight, not at eight. Lessons begin at half past eight, and the afternoon ends at the usual time.',
      'The early room stays open from half past seven for whoever needs it. You do not have to sign up again: last term’s list is still good.',
      'The bus from the harbour leaves ten minutes later than before. The other two do not change.',
    ]],
    ['swimming', 'Swimming starts again in March', 5, ['Classes 3 and 4 go on Tuesdays, classes 5 and 6 on Thursdays.']],
    ['lost-and-found', 'Eleven single gloves are waiting', 8, ['They are in the box beside the front door until the holidays.']],
    ['garden', 'Hands wanted for the school garden', 12, ['One Saturday morning in February. Boots help, experience does not matter.']],
    ['lunch', 'The new lunch menu', 16, ['Soup twice a week, and bread from the bakery on the corner.']],
    ['reading-week', 'What the children read in reading week', 20, ['The list is long, and dragons are on it nine times.']],
  ],
  documents: ['Request for a day off', 'Lunch: allergies', 'Sports insurance', 'Lost bus pass'],
};

const school = (page) => {
  const { name, news, documents } = SCHOOL;
  const wrap = (title, body) => `<!doctype html><html lang="en"><head><title>${esc(title)}</title></head><body>${body}</body></html>`;
  if (page === 'news') {
    return wrap(name, `<header><h1>${name}</h1></header><main><section class="news"><h2>News</h2>${news.map(([slug, title, days]) => {
      const day = new Date(Date.now() - days * 86400e3).toISOString().slice(0, 10);
      return `<article class="entry"><h3><a href="/news/${slug}">${esc(title)}</a></h3><time datetime="${day}">${day}</time></article>`;
    }).join('')}</section></main><aside><h2>Forms</h2><ul class="forms">${documents.map((d) => `<li><a href="/forms/${slugOf(d)}">${esc(d)}</a></li>`).join('')}</ul></aside>`);
  }
  const found = news.find(([slug]) => page === `news/${slug}`);
  return found && wrap(found[1], `<article><h1>${esc(found[1])}</h1>${found[3].map((p) => `<p>${esc(p)}</p>`).join('')}</article>`);
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
/** A route through what was kept, a question that took months: [title, how it bears on the question, why it is there]. */
export const ROUTE = [
  ['Does an old house need new radiators for a heat pump?', 'supports', 'Six of our eight rooms stayed warm.'],
  ['What a heat pump and a small server have in common', 'contradicts', 'The worst week costs more than we thought.'],
  ['Quotes for a heat pump, and how to read them', 'deepens', 'Ask for the heat loss, room by room.'],
];

const slugOf = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
/** Everything a source ever published: [hours ago, title, paragraphs]. */
const published = (source) => [
  ...source.articles,
  ...REST.filter((r) => r[0] === source.slug).map(([, hours, title, line]) => [hours, title, [line]]),
  ...KEPT.filter((k) => k[1] === source.slug).map(([days, , title, text]) => [days * 24 + 20, title, text]),
];

/** Each publication has a site of its own; `.example` belongs to nobody (shoot.mjs says how it leads here). */
export const site = (slug) => `http://${slug}.example`;

/** What the made-up web answers at an address: a source's feed, an article's page, or nothing. */
export function answer(url) {
  const { hostname, pathname } = new URL(url);
  const slug = hostname.replace('.example', '');
  const [, page, ...rest] = pathname.split('/');
  if (slug === SCHOOL.slug) {
    const body = school([page, ...rest].join('/'));
    return body && { type: 'text/html; charset=utf-8', body };
  }
  const source = SOURCES.find((s) => s.slug === slug);
  if (!source) return undefined;
  if (page === 'feed.xml') return { type: 'application/rss+xml', body: rss(source) };
  const found = published(source).find(([, title]) => slugOf(title) === page);
  if (!found) return undefined;
  const [, title, text] = found;
  return { type: 'text/html; charset=utf-8', body: `<!doctype html><html lang="en"><title>${esc(title)}</title><article><h1>${esc(title)}</h1>${text.map((p) => `<p>${esc(p)}</p>`).join('')}</article></html>` };
}

function rss(source) {
  const items = published(source).map(([hours, title, text]) => {
    const link = `${site(source.slug)}/${slugOf(title)}`;
    const date = new Date(Date.now() - hours * 3600e3).toUTCString();
    return `<item><title>${esc(title)}</title><link>${link}</link><guid>${link}</guid><pubDate>${date}</pubDate><description>${esc(text.map((p) => `<p>${esc(p)}</p>`).join(''))}</description></item>`;
  });
  return `<?xml version="1.0"?><rss version="2.0"><channel><title>${esc(source.name)}</title><link>${site(source.slug)}/</link><description>${esc(source.name)}</description>${items.join('')}</channel></rss>`;
}
