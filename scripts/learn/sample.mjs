import { crc32 } from 'node:zlib';
import { ART } from './art.mjs';
import { STARS } from './stars.mjs';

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
/** What was done with some of the short ones, so that the library has a past: [hours ago, title, what changed]. */
export const TOUCHED = [
  [1, 'Gloves, compared at two degrees', { later: 'someday' }],
  [2, 'Moss on the north side, and other half-truths', { state: 'started' }],
  [3, 'A lock is only as good as the stand', { state: 'read' }],
  [4, 'Tram line 3 runs late this week', { state: 'skipped' }],
  [26, 'The pan we keep reaching for', { state: 'read' }],
  [28, 'Library opens on Sundays from February', { state: 'read' }],
];

/** What was put together over months, for one question. */
export const TOGETHER = ['Does an old house need new radiators for a heat pump?', 'What a heat pump and a small server have in common', 'Quotes for a heat pump, and how to read them'];

/** What was saved in Pocket for years: [days ago, source, title, tags, paragraphs, highlight]. */
export const SAVED = [
  [2890, 'the-long-view', 'A night train is a hotel that moves', ['travel'], [
    'You go to bed in one country and have breakfast in another. The bed is narrow, the coffee is thin, and nobody who has done it once talks about the coffee.',
    'Take the lower berth if you like to look out, and the upper one if you like to sleep. Bring your own water, a small lock and something for your ears.',
    'Book early. The two-bed cabins are gone three months before the summer, the seats on the same train are there until the last day.',
  ], 'The two-bed cabins are gone three months before the summer'],
  [2410, 'two-wheels', 'Taking a bike on the night train', ['travel', 'bikes'], [
    'There are six hooks on the whole train, and they are sold like beds. A folding bike in a bag needs none of them and goes under the lower berth.',
  ], 'A folding bike in a bag needs none of them'],
  [2655, 'the-long-view', 'Four days in a port with nothing to see', ['travel'], ['We chose the town because no guide had a page on it. By the third day the baker knew our order.']],
  [2205, 'field-letter', 'Walking the coast in the wrong season', ['travel'], ['In November the path is empty, the light is low and every second door is closed. Ring anyway.']],
  [2780, 'slow-kitchen', 'A starter you can forget for a month', ['cooking'], ['Dry a spoonful on paper, crumble it into a jar and leave it. Two days of flour and water bring it back.']],
  [2340, 'slow-kitchen', 'Onions, slower than you think', ['cooking'], ['Forty minutes, not ten. Every recipe lies about this.']],
  [1990, 'slow-kitchen', 'The soup my neighbour never wrote down', ['cooking'], ['We cooked it together three times before the quantities stayed the same.']],
  [2560, 'plain-systems', 'Names are the cheapest documentation', ['work'], ['We renamed eleven things in a week and closed four pages of the wiki.']],
  [1875, 'on-call', 'Write the runbook while it hurts', ['work'], ['The best hour to write it down is the one after the incident, when you still remember what you did not know.']],
  [2120, 'plain-systems', 'A small team should be bored by its tools', ['work'], ['Excitement belongs in what you make with them.']],
  [2475, 'warm-house', 'Oil a wooden worktop twice a year', ['house'], ['Once when the heating goes on, once when it goes off.']],
  [1940, 'warm-house', 'The shelf that holds, and why', ['house'], ['The wall decides, not the shelf. Knock first.']],
];

/** The articles with a picture, by title; the pictures are in art.mjs. */
const PICTURES = {
  'Three winters with a heat pump in a house from 1931': 'house',
  'A loaf that waits for you': 'loaf',
  'Council publishes the plan for Harbour Street': 'harbour',
  'A cycle lane by the water, at last': 'bicycle',
  'The bird that learned to use the traffic lights': 'crow',
  'The database that fits in one file': 'drawer',
};

/** Podcasts that are only listed, each with a cover in art.mjs: [hours ago, title, minutes]. */
export const LONG = {
  slug: 'the-long-table', name: 'The Long Table', about: 'One guest, one table, and nobody looks at the clock. A conversation every day or two, as long as it needs to be.', episodes: [
    [6, 'A shepherd who reads the weather', 74],
    [30, 'Two sisters and one bookshop', 58],
    [54, 'News from the table', 9],
    [70, 'Soup, in five questions', 12],
    [78, 'What a bridge builder is afraid of', 66],
    [102, 'A letter from a listener', 4],
    [126, 'The last lighthouse keeper', 81],
  ],
};
export const SHOWS = [LONG,
  { slug: 'fourth-floor', name: 'Fourth Floor', about: 'A house, its neighbours, and what they hear through the walls.', episodes: [[4, 'The piano that moved in at night', 27], [50, 'Who waters the plants in August', 23], [98, 'A key under the wrong mat', 31]] },
  { slug: 'night-shift', name: 'Night Shift', about: 'People who work while the others sleep.', episodes: [[27, 'Three in the morning at the bakery', 36], [75, 'The switchboard of a hospital', 41]] },
  { slug: 'next-door', name: 'Next Door', about: 'Stories from places one walks past.', episodes: [[31, 'The shop that repairs umbrellas', 19], [120, 'A museum with one room', 22]] },
  { slug: 'prime-numbers', name: 'Prime Numbers', about: 'One number each time, and where it turns up.', episodes: [[52, 'Seventeen, and the cicadas', 14], [170, 'Why a week has seven days', 16]] },
];

/** The file Pocket gave when it closed: a zip with the list of links and the highlights. */
export function pocketFile() {
  const at = (days) => Math.floor(Date.now() / 1000) - days * 86400;
  const link = ([, slug, title]) => `${site(slug)}/${slugOf(title)}`;
  const rows = SAVED.map((s) => [`"${s[2]}"`, link(s), at(s[0]), s[3].join('|'), 'unread'].join(','));
  const marks = SAVED.filter((s) => s[5]).map((s) => ({ url: link(s), title: s[2], highlights: [{ quote: s[5], created_at: at(s[0]) }] }));
  return zip([['part_000000.csv', ['title,url,time_added,tags,status', ...rows].join('\n')], ['annotations/part_000000.json', JSON.stringify(marks)]]);
}

/** The two files of a Readwise Reader library: the list, and the texts with a PDF. Seven are still to read; three only passed through the feeds. */
export function readerFiles(manual) {
  const id = (n) => `01j${String(n).padStart(23, '0')}`;
  const rows = ['Title,URL,ID,Document tags,Saved date,Reading progress,Location,Seen'], files = [];
  const add = (title, url, tags, days, place, ext, body) => {
    const n = rows.length;
    const day = new Date(Date.now() - days * 86400e3).toISOString().slice(0, 19).replace('T', ' ');
    rows.push(`"${title}",${url},${id(n)},"[${tags.map((t) => `'${t}'`).join(', ')}]",${day}+00:00,0,${place},True`);
    files.push([`Library/${title.replace(/[:/]/g, '')} (${id(n)}).${ext}`, body]);
  };
  // A text this short would be read from its page instead: the pictures show its title only, so it is there a few times.
  const whole = (text) => text.map((p) => `<p>${p}</p>`).join('').repeat(12);
  SAVED.forEach(([days, slug, title, tags, text], i) => add(title, `${site(slug)}/${slugOf(title)}`, tags, days / 4, i % 2 ? 'archive' : 'new', 'html', whole(text)));
  add('Tern 8 heat pump: owner’s manual', 'private://read/1', ['house'], 12, 'new', 'pdf', manual);
  for (const title of ['Ten gadgets of the week', 'What we are reading', 'Links for a Friday']) add(title, `${site('small-print')}/${slugOf(title)}`, [], 3, 'feed', 'html', `<p>${title}.</p>`);
  return [
    { name: 'reader-library.csv', mimeType: 'text/csv', buffer: Buffer.from(rows.join('\n')) },
    { name: 'reader-library.zip', mimeType: 'application/zip', buffer: zip(files) },
  ];
}

/** A zip of a few small files, stored as they are. */
function zip(files) {
  const parts = [], index = [];
  let at = 0;
  for (const [name, text] of files) {
    const body = Buffer.from(text), path = Buffer.from(name);
    const about = Buffer.alloc(26); // the version, no flags, stored, no date, then the sums and lengths
    about.writeUInt16LE(20, 0);
    about.writeUInt32LE(crc32(body), 10);
    about.writeUInt32LE(body.length, 14);
    about.writeUInt32LE(body.length, 18);
    about.writeUInt16LE(path.length, 22);
    const place = Buffer.alloc(14);
    place.writeUInt32LE(at, 10);
    index.push(Buffer.from('PK\x01\x02\x14\x00', 'latin1'), about, place, path);
    parts.push(Buffer.from('PK\x03\x04', 'latin1'), about, path, body);
    at += 30 + path.length + body.length;
  }
  const list = Buffer.concat(index), end = Buffer.alloc(22);
  end.write('PK\x05\x06', 'latin1');
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(list.length, 12);
  end.writeUInt32LE(at, 16);
  return Buffer.concat([...parts, list, end]);
}

/** A podcast that publishes what is said: [the second it is said at, who says it, words]. Its sound is silence. */
export const PODCAST = {
  slug: 'low-tide-radio', name: 'Low Tide Radio', about: 'Small stories from a harbour town, told outdoors, whatever the weather.', seconds: 372, title: 'The bell that rings for nobody',
  notes: 'Every evening at six a bell rings at the end of the old pier. No ship has needed it since 1974. We went to ask who still rings it.',
  said: [
    [0, 'Ada', 'It is five to six, it is raining, and we are standing at the end of the old pier with a man who has a key.'],
    [24, 'Ada', 'The key opens a wooden box. In the box there is a rope, and at the other end of the rope there is a bell that no ship has needed since 1974.'],
    [58, 'Tom', 'My father rang it for the ferry. In fog you could not see the pier from the water, so he rang every two minutes, some nights until morning.'],
    [97, 'Ada', 'Then the ferry got a radar, and later there was no ferry. Somebody from the harbour office came to take the bell down.'],
    [131, 'Tom', 'He came at six, and I was ringing it. He listened, he had a coffee with us, and he wrote in his report that the bell was in use.'],
    [168, 'Ada', 'So it stayed. And because the report said it was in use, somebody had to use it.'],
    [203, 'Tom', 'People set their watches by it. The baker closes when she hears it. If I am two minutes late, someone calls to ask whether I am well.'],
    [246, 'Ada', 'He is seventy-eight. There is a list of names inside the lid of the box now, one for each day of the week. The youngest is eleven.'],
    [291, 'Tom', 'She rings too fast. I told her: leave it time to finish. A bell is mostly what comes after.'],
    [330, 'Ada', 'It is six o’clock. We stop talking here, so that you can hear it.'],
  ],
};

/** A tournament that everybody writes about, once it `started`: [source, hours ago, title, line]. */
export const CUP = { started: false, articles: [
  ['harbour-post', 1, 'World Cup: big screen on the market square', 'The square opens at five, and the tram stops one street earlier.'],
  ['harbour-post', 2, 'Which bars show the World Cup, street by street', 'Thirty-one of them, with the ones that also serve dinner.'],
  ['harbour-post', 3, 'World Cup traffic: what closes tonight', 'Four streets, from four in the afternoon.'],
  ['slow-kitchen', 1, 'Eleven snacks for a World Cup evening', 'All of them can wait for extra time.'],
  ['slow-kitchen', 4, 'What to cook at half-time', 'Fifteen minutes are enough for a World Cup omelette.'],
  ['two-wheels', 2, 'Riding home after the World Cup match', 'Lights on, and give the scooters some room.'],
  ['on-call', 2, 'Our traffic during a World Cup final', 'It falls to nothing, and then everybody comes back in one minute.'],
  ['plain-systems', 3, 'We built a World Cup sweepstake in one file', 'Sixty lines, and one argument about the rules.'],
  ['field-letter', 3, 'What the grass of a World Cup pitch is made of', 'Two kinds, and one of them is sewn in.'],
  ['the-long-view', 1, 'The World Cup I remember is the one on the radio', 'You had to imagine everything, so everything was perfect.'],
] };

const slugOf = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
/** Everything a source ever published: [hours ago, title, paragraphs]. */
const published = (source) => [
  ...source.articles,
  ...REST.filter((r) => r[0] === source.slug).map(([, hours, title, line]) => [hours, title, [line]]),
  ...(CUP.started ? CUP.articles : []).filter((c) => c[0] === source.slug).map(([, hours, title, line]) => [hours, title, [line]]),
  ...KEPT.filter((k) => k[1] === source.slug).map(([days, , title, text]) => [days * 24 + 20, title, text]),
];

/** Each publication has a site of its own; `.example` belongs to nobody (shoot.mjs says how it leads here). */
export const site = (slug) => `http://${slug}.example`;

/** Follows the podcasts, with one episode left halfway and one hardly begun. */
export async function podcasts(call) {
  for (const show of [PODCAST, ...SHOWS]) await call('POST', '/sources', { url: `${site(show.slug)}/feed.xml`, folder: 'Podcasts' });
  const { items } = await call('GET', '/items?show=episodes&limit=100');
  const at = (title, position, duration, finished = false) => call('PATCH', `/items/${items.find((i) => i.title === title).id}`, { position, duration, finished });
  for (const [title, minutes] of [['Soup, in five questions', 12], ['The last lighthouse keeper', 81], ['Two sisters and one bookshop', 58], ['Three in the morning at the bakery', 36]]) await at(title, minutes * 60, minutes * 60, true);
  await at('The piano that moved in at night', 540, 27 * 60);
  await at(PODCAST.title, 131, PODCAST.seconds);
}

/** A newsletter whose articles are whole only for who pays: its feed and its pages give the others the first lines. */
export const PAID = {
  slug: 'quiet-desk', name: 'The Quiet Desk', member: 'reader=robin', articles: [
    [6, 'How to say no to a meeting', [
      'A colleague invites you to an hour on Thursday. There is no agenda, there are nine people, and you know you will say nothing. Most of us accept, because a no feels like a judgement on the person who asked.',
      'It is easier when the no comes with something. Ask what should be decided, and offer to write your answer before Thursday. Half of the time the answer is all they needed, and the hour goes back to nine people.',
      'When you do have to be there, ask to come for your part. “I can join for the first fifteen minutes” is a sentence nobody has ever refused me.',
      'The hard case is the meeting that repeats. Nobody remembers who wanted it, so nobody ends it. Propose to skip it twice, and to look at what went wrong without it. In four years, I have brought back only one.',
      'What to write, word for word: “Thank you for asking me. What do we need to decide? I can send you my view by Wednesday, and if you still want to talk, I am free after two.”',
    ]],
    [80, 'The first week of a new manager', [
      'Do not change anything in the first week. Ask every person the same three questions, and write down the answers in their words.',
      'The three questions are what works, what does not, and what they would do tomorrow if nobody could stop them. The third is the one to read again in June.',
    ]],
  ],
};
/** The newsletters in the sample mailbox: [days ago, sender, address, subject, html]. */
export const LETTERS = [
  ...[2, 9, 16, 23, 29].map((d, i) => [d, PAID.name, 'letters@quiet-desk.example', ['What a good one-to-one leaves out', 'Notes that somebody else can read', 'The day with nothing in it', 'Asking for help, early', 'A list of what I stopped doing'][i]]),
  ...[1, 8, 15, 22, 29].map((d, i) => [d, 'Slow Kitchen', 'hello@slow-kitchen.example', ['Soup for a Tuesday', 'What to do with one leek', 'The good knife', 'Rice, again', 'Lentils in ten minutes'][i]]),
  ...[5, 19].map((d, i) => [d, 'Harbour Books', 'shop@harbour-books.example', ['New on the shelf', 'Signed copies'][i]]),
  [12, 'Two Feathers', 'post@two-feathers.example', 'Birds of the month'],
].map((l) => [...l, `<p>${l[3]}.</p>`]);

/** What the made-up web answers at an address: a source's feed, an article's page, or nothing. `cookie` is what a browser sends with it. */
export function answer(url, cookie = '') {
  const { hostname, pathname } = new URL(url);
  const slug = hostname.replace('.example', '');
  const [, page, ...rest] = pathname.split('/');
  if (slug === SCHOOL.slug) {
    const body = school([page, ...rest].join('/'));
    return body && { type: 'text/html; charset=utf-8', body };
  }
  if (slug === PAID.slug) return letter(page, cookie.includes(PAID.member));
  if (page === 'art') return ART[rest[0]?.replace('.svg', '')] && { type: 'image/svg+xml', body: ART[rest[0].replace('.svg', '')] };
  if (slug === PODCAST.slug) return podcast(page);
  const show = SHOWS.find((s) => s.slug === slug);
  if (show) return page === 'feed.xml' ? { type: 'application/rss+xml', body: listed(show) } : { type: 'audio/wav', body: silence(5) };
  const source = [...SOURCES, ...STARS].find((s) => s.slug === slug);
  if (!source) return undefined;
  if (page === 'feed.xml') return { type: 'application/rss+xml', body: rss(source) };
  const saved = SAVED.filter((s) => s[1] === slug).map(([days, , title, , text]) => [days * 24, title, text]);
  const found = [...published(source), ...saved].find(([, title]) => slugOf(title) === page);
  if (!found) return undefined;
  const [, title, text] = found;
  return { type: 'text/html; charset=utf-8', body: `<!doctype html><html lang="en"><title>${esc(title)}</title><article><h1>${esc(title)}</h1>${text.map((p) => `<p>${esc(p)}</p>`).join('')}</article></html>` };
}

/** The site of the paid newsletter: all of an article to who is signed in, its first lines to the others. */
function letter(page, member) {
  const { slug, name, articles } = PAID;
  if (page === 'feed.xml') return { type: 'application/rss+xml', body: rss({ slug, name, articles: articles.map(([hours, title, text]) => [hours, title, text.slice(0, 1)]) }) };
  const found = articles.find(([, title]) => slugOf(title) === page);
  if (!found) return undefined;
  const [, title, text] = found;
  const end = member ? '' : '<aside>The rest of this letter is for subscribers.</aside>';
  return { type: 'text/html; charset=utf-8', body: `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title><style>:root{color-scheme:light dark}body{margin:0;background:light-dark(#fbf7f0,#1d1a17);color:light-dark(#2b2520,#ece5dc);font:20px/1.65 Georgia,serif}header{display:flex;justify-content:space-between;padding:22px 40px;border-bottom:1px solid light-dark(#e4dacb,#3a342d);font:600 17px Inter,sans-serif}header span{font-weight:400;opacity:.7}article{max-width:640px;margin:56px auto}h1{font-size:44px;line-height:1.15;margin:0 0 12px}aside{padding:20px;border:1px solid}</style></head><body><header>${esc(name)}<span>${member ? 'Subscriber: Robin' : 'Subscribe'}</span></header><article><h1>${esc(title)}</h1>${text.slice(0, member ? undefined : 1).map((p) => `<p>${esc(p)}</p>`).join('')}${end}</article></body></html>` };
}

function rss(source) {
  const items = published(source).map(([hours, title, text]) => {
    const picture = PICTURES[title] ? `<media:content medium="image" url="${site(source.slug)}/art/${PICTURES[title]}.svg"/>` : '';
    const link = `${site(source.slug)}/${slugOf(title)}`;
    const date = new Date(Date.now() - hours * 3600e3).toUTCString();
    return `<item><title>${esc(title)}</title><link>${link}</link><guid>${link}</guid><pubDate>${date}</pubDate><description>${esc(text.map((p) => `<p>${esc(p)}</p>`).join(''))}</description>${picture}</item>`;
  });
  return `<?xml version="1.0"?><rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/"><channel><title>${esc(source.name)}</title><link>${site(source.slug)}/</link><description>${esc(source.name)}</description>${items.join('')}</channel></rss>`;
}

/** The podcast's feed, the sound of its episode and what is said in it. */
function podcast(page) {
  const { slug, name, about, seconds, title, notes, said } = PODCAST;
  if (page === 'episode.wav') return { type: 'audio/wav', body: silence(seconds) };
  if (page === 'episode.vtt') {
    const time = (s) => `00:${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}.000`;
    return { type: 'text/vtt', body: `WEBVTT\n\n${said.map(([at, who, words], i) => `${time(at)} --> ${time(said[i + 1]?.[0] ?? seconds)}\n<v ${who}>${words}`).join('\n\n')}\n` };
  }
  if (page !== 'feed.xml') return undefined;
  const at = site(slug);
  return { type: 'application/rss+xml', body: `<?xml version="1.0"?><rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd" xmlns:podcast="https://podcastindex.org/namespace/1.0"><channel><title>${name}</title><link>${at}/</link><description>${esc(about)}</description><itunes:image href="${at}/art/${slug}.svg"/><item><title>${title}</title><guid>${at}/bell</guid><pubDate>${new Date(Date.now() - 3600e3).toUTCString()}</pubDate><description>${esc(`<p>${notes}</p>`)}</description><itunes:duration>${seconds}</itunes:duration><enclosure url="${at}/episode.wav" type="audio/wav" length="${44 + seconds * 8000}"/><podcast:transcript url="${at}/episode.vtt" type="text/vtt"/></item></channel></rss>` };
}

/** The feed of a podcast that is only listed. */
function listed({ slug, name, about, episodes }) {
  const at = site(slug);
  const items = episodes.map(([hours, title, minutes], i) => `<item><title>${esc(title)}</title><guid>${at}/${i}</guid><pubDate>${new Date(Date.now() - hours * 3600e3).toUTCString()}</pubDate><description>${esc(about)}</description><itunes:duration>${minutes * 60}</itunes:duration><enclosure url="${at}/${i}.wav" type="audio/wav" length="40044"/></item>`);
  return `<?xml version="1.0"?><rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd"><channel><title>${name}</title><link>${at}/</link><description>${esc(about)}</description><itunes:image href="${at}/art/${slug}.svg"/>${items.join('')}</channel></rss>`;
}

/** So many seconds of nothing, as a WAV of 8,000 bytes a second. */
function silence(seconds) {
  const size = seconds * 8000, wav = Buffer.alloc(44 + size, 128);
  wav.write('RIFF', 0);
  wav.writeUInt32LE(36 + size, 4);
  wav.write('WAVEfmt ', 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20); // plain samples
  wav.writeUInt16LE(1, 22); // one channel
  wav.writeUInt32LE(8000, 24);
  wav.writeUInt32LE(8000, 28);
  wav.writeUInt16LE(1, 32);
  wav.writeUInt16LE(8, 34);
  wav.write('data', 36);
  wav.writeUInt32LE(size, 40);
  return wav;
}

/** What a Kindle keeps in "My Clippings.txt": real lines of books anyone may copy, with invented days. */
const CLIPPINGS = [
  [58, 'Walden', 'Henry David Thoreau', 41, 'Our life is frittered away by detail.', 'Read this again before saying yes to anything.'],
  [57, 'Walden', 'Henry David Thoreau', 44, 'Time is but the stream I go a-fishing in.'],
  [41, 'Moby-Dick', 'Herman Melville', 62, 'It is not down in any map; true places never are.'],
  [38, 'Moby-Dick', 'Herman Melville', 188, 'I know not all that may be coming, but be it what it will, I’ll go to it laughing.'],
  [24, 'Middlemarch', 'George Eliot', 73, 'It is a narrow mind which cannot look at a subject from various points of view.'],
  [9, 'Frankenstein', 'Mary Shelley', 201, 'Nothing is so painful to the human mind as a great and sudden change.'],
];
export function clippingsFile() {
  const day = (days) => new Date(Date.now() - days * 86400e3).toLocaleString('en-US', { timeZone: 'UTC', weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', second: '2-digit' }).replace(' at ', ' ');
  const entry = (title, author, what, days, text) => `${title} (${author})\r\n- Your ${what} | Added on ${day(days)}\r\n\r\n${text}\r\n==========\r\n`;
  const place = (page) => `on page ${page} | Location ${page * 15}`;
  return Buffer.from('\ufeff' + CLIPPINGS.map(([days, title, author, page, text, note]) => entry(title, author, `Highlight ${place(page)}-${page * 15 + 1}`, days, text) + (note ? entry(title, author, `Note ${place(page)}`, days, note) : '')).join(''));
}

/** The manual of an invented heat pump, printed as a PDF by the browser. */
const curve = `<svg viewBox="0 0 520 230" width="100%" font-family="Arial"><g fill="none" stroke="#c9d1d6">${[40, 80, 120, 160].map((y) => `<path d="M50 ${y}H500"/>`).join('')}</g><path d="M50 20V190H500" fill="none" stroke="#33434c" stroke-width="1.5"/><path d="M50 60C180 80 330 120 500 170" fill="none" stroke="#c2553a" stroke-width="4"/><path d="M50 100C180 112 330 138 500 176" fill="none" stroke="#0b7a57" stroke-width="4"/><g font-size="12" fill="#33434c"><text x="42" y="64" text-anchor="end">55</text><text x="42" y="124" text-anchor="end">40</text><text x="42" y="184" text-anchor="end">25</text><text x="50" y="208">-10 °C</text><text x="265" y="208">5 °C</text><text x="470" y="208">20 °C</text><text x="170" y="62" fill="#c2553a">Radiators</text><text x="150" y="136" fill="#0b7a57">Floor heating</text></g></svg>`;
export const MANUAL = `<!doctype html><html lang="en"><head><title>Tern 8 heat pump: owner’s manual</title><style>@page{size:A4;margin:24mm 22mm}body{font:11pt/1.55 Arial,sans-serif;color:#1d2a30}h1{font-size:30pt;line-height:1.15;margin:60mm 0 6mm}h2{font-size:17pt;margin:0 0 4mm;break-before:page}p{margin:0 0 4mm}figure{margin:6mm 0}figcaption{font-size:9pt;color:#5b6b73}</style></head><body>
<h1>Tern 8 heat pump: owner’s manual</h1><p>For the person who lives with it, not for the installer.</p>
<h2>1. The first week</h2><p>The house will feel different before it feels warm. A heat pump gives a little heat all day, so the radiators are lukewarm and that is right.</p><p>Do not switch it off at night. Warming a cold house again in the morning costs more than keeping it warm.</p><p>In the first week, leave every setting as the installer left it, and write down the temperature of each room at eight in the evening.</p>
<h2>2. The heating curve</h2><p>The curve tells the pump how warm the water should be for the weather outside. The colder the day, the warmer the water.</p><figure>${curve}<figcaption>Figure 2. Temperature of the water, for radiators and for floor heating.</figcaption></figure><p>If the rooms are too warm on mild days, lower the curve by one step and wait two days before you change it again.</p>
<h2>3. What needs care</h2><p>Clean the filter twice a year, in October and in March. It is behind the lower panel, and no tool is needed.</p><p>Keep half a metre free in front of the outdoor unit. Leaves and snow make it work harder.</p><p>In winter the unit stops for a few minutes and steams. It is melting its own ice, and it is not a fault.</p>
<h2>4. When to call</h2><p>Call the installer when the display shows a red code for more than an hour, or when the pressure falls below one bar twice in a month.</p></body></html>`;
