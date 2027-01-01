// The pictures of the app, for Home, Features and Learn: for each case, starts a real OpenTodo Read on an empty folder,
// gives it the made-up sources of sample.mjs and photographs the screens, in light and dark, into src/assets/shots/ (2x): phone-* and wide-* for Home and
// Features, learn-* for Learn.
//
//   OTR_BIN=/path/to/opentodoread node scripts/learn/shoot.mjs [case ...]
//
//   SHOT_LANG=it OTR_BIN=… node scripts/learn/shoot.mjs   phone-* and wide-* in Italian, <name>-it-*.png
//
// Build the app first, in OpenTodoRead: (cd web && npm ci && npm run build) && go build -o /tmp/opentodoread ./cmd/opentodoread
// The made-up sites have addresses of their own, on port 80 of this computer. Once, add to /etc/hosts:
//
//   127.0.0.1 warm-house.example slow-kitchen.example plain-systems.example on-call.example harbour-post.example two-wheels.example field-letter.example the-long-view.example old-mill-school.example low-tide-radio.example the-long-table.example
//   127.0.0.1 the-slow-line.example crumb.example house-notes.example two-feathers.example salt-water.example row-by-row.example street-level.example small-print.example
//   127.0.0.1 fourth-floor.example night-shift.example next-door.example prime-numbers.example quiet-desk.example imap.robin.example
//   127.0.0.1 lamp-room.example pots-and-rain.example tomato-diary.example fourth-balcony.example the-seed-tin.example allotment-weekly.example a-bridge-a-week.example city-wire.example morning-tram.example station-street.example river-desk.example search.robin.example cloud.robin.example
//
// The case `paid` needs the folder of the browser extension too: OTR_EXTENSION=/path/to/OpenTodoRead/extension
//
// SCHEME=light takes only the light ones, to try a scene out.
// SERVE=1 leaves the app running after the seed, to look around or to film: the address and the sign-in are printed.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { chromium } from '@playwright/test';
import { CUP, KEPT, LETTERS, LONG, MANUAL, PAID, SCHOOL, SOURCES, TOGETHER, TOUCHED, answer, clippingsFile, podcasts, readerFiles, pocketFile, site } from './sample.mjs';
import { certificate, mailbox } from './mailbox.mjs';
import { STARS } from './stars.mjs';
import { BRIDGES, CLOUD, EDIT, NIGHT, PAPERS, SHOP, SUBJECT, more } from './web.mjs';

const bin = process.env.OTR_BIN;
if (!bin) throw new Error('OTR_BIN: the path of the app to photograph (see the top of this file)');
const APP = 'http://127.0.0.1:4402';
const ACCOUNT = { name: 'Robin', email: 'robin@example.com', password: 'a long sample password', code: 'sample-setup-code' };
const out = path.resolve('src/assets/shots');
const only = process.argv.slice(2);
const lang = process.env.SHOT_LANG ?? 'en';
/** What the pictures of the pages look for in the app, in each language. */
const WORDS = {
  en: { later: /^Later/, search: 'Find an article', library: 'Library', explore: 'Explore', all: /^All you kept/, find: 'Search texts, highlights and notes', know: /^What do I know about/, yours: 'Your words', add: /^Add a source/, address: 'https://go.dev/blog', look: 'Look', save: 'Save for later', filters: 'Filters', short: 'Under 15 min', podcasts: 'Podcasts', again: 'Go back over a few', soon: 'Soon', while: 'In a while', askMe: 'Ask me this', ok: 'Save', closePlayer: 'Close the player', share: 'Share', kept: /^Kept/ },
  it: { later: /^Più tardi/, search: 'Ritrova un articolo', library: 'Libreria', explore: 'Esplora', all: /^Tutti i conservati/, find: 'Cerca nel testo, nelle sottolineature e nelle note', know: /^Cosa so di/, yours: 'Le tue parole', add: /^Aggiungi una fonte/, address: 'https://go.dev/blog', look: 'Guarda', save: 'Salva per dopo', filters: 'Filtri', short: 'Meno di 15 min', podcasts: 'Podcast', again: 'Ripassane qualcuna', soon: 'Presto', while: 'Tra un po’', askMe: 'Chiedimela', ok: 'Salva', closePlayer: 'Chiudi il lettore', share: 'Condividi', kept: /^Conservat/ },
}[lang];
/** Nine in the morning somewhere, whatever the time here: "Tonight" is there to choose, and the day's articles are of today. */
const now = new Date().getUTCHours();
const hours = now > 21 ? 33 - now : 9 - now; // time zones go from 12 behind to 14 ahead
const morning = `Etc/GMT${hours > 0 ? '-' : '+'}${Math.abs(hours)}`; // its sign is the other way round

const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
const web = http.createServer(async (req, res) => {
  const url = `http://${req.headers.host}${req.url}`;
  const page = answer(url, req.headers.cookie) ?? more(url, req.method, Buffer.concat(await req.toArray()).toString());
  if (!page) return void res.writeHead(404).end();
  res.writeHead(page.status ?? 200, { 'Content-Type': page.type }).end(page.body);
}).listen(80, '127.0.0.1');

const until = async (what, ask) => {
  for (let i = 0; i < 100; i++) {
    const answer = await ask().catch(() => undefined);
    if (answer) return answer;
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`waited 20 s for ${what}`);
};

try {
  // A scene reads and puts off articles, so each starts from an app of its own.
  const scenes = Object.entries(lang === 'it' ? { phone, wide } : { phone, wide, five, find, watch, together, school, train, rules, listen, pocket, mute, galaxy, kindle, manual, short, share, reader, paid, price, garden, pile, blog, notes, queue, pages });
  const wanted = scenes.filter(([name]) => !only.length || only.includes(name));
  if (process.env.SERVE) await run('light');
  else for (const scheme of process.env.SCHEME ? [process.env.SCHEME] : ['light', 'dark']) for (const [name, scene] of wanted) await run(scheme, name, scene);
} finally {
  await browser.close();
  web.close();
}

async function run(scheme, name, scene) {
  Object.assign(CUP, { started: false });
  Object.assign(EDIT, { done: false });
  SHOP.price = '49.00';
  CLOUD.clear();
  const data = fs.mkdtempSync(path.join(os.tmpdir(), 'read-learn-'));
  const post = certificate(data, 'imap.robin.example');
  const app = spawn(bin, { stdio: ['ignore', 'ignore', 'inherit'], env: { PATH: process.env.PATH, HOME: data, OTR_DATA_DIR: data, OTR_ADDR: '127.0.0.1:4402', OTR_PUBLIC_URL: APP, OTR_ALLOW_PRIVATE: 'true', OTR_SETUP_CODE: ACCOUNT.code, OTR_BACKUPS: '0', OTR_LOG_LEVEL: 'error', SSL_CERT_FILE: post.cert } });
  const stopped = new Promise((done) => app.once('exit', done));
  try {
    await until('the app', async () => (await fetch(`${APP}/readyz`)).ok);
    const owner = await browser.newContext({ baseURL: APP, extraHTTPHeaders: { Origin: APP } });
    const call = async (method, url, body) => {
      const r = await owner.request.fetch(`/api/v1${url}`, { method, data: body });
      if (!r.ok()) throw new Error(`${method} ${url}: ${r.status()} ${await r.text()}`);
      return r.status() === 204 ? undefined : r.json().catch(() => undefined);
    };
    await call('POST', '/setup', ACCOUNT);
    await seed(call, data);
    if (process.env.SERVE) {
      console.log(`${APP}  ${ACCOUNT.email}  ${ACCOUNT.password}  (Ctrl+C to stop)`);
      await new Promise((stop) => process.once('SIGINT', stop));
    } else {
      await shoot(scheme, name, scene, call, await owner.storageState(), post);
    }
  } finally {
    app.kill();
    await stopped;
    fs.rmSync(data, { recursive: true, force: true });
  }
}

/** Follows the sources, keeps and highlights what was "read months ago", and leaves the last two days unread. */
async function seed(call, data) {
  await call('POST', '/watchers', { words: 'Harbour Street' });
  await call('POST', '/rules', { words: ['database'], field: 'any', action: 'label', label: 'Databases' });
  for (const s of SOURCES) await call('POST', '/sources', { url: `${site(s.slug)}/feed.xml`, folder: s.folder });
  const { items } = await call('GET', '/items?show=all&limit=100');
  const byTitle = (title) => items.find((i) => i.title === title) ?? (() => { throw new Error(`no article "${title}"`); })();
  for (const title of TOGETHER) await call('PUT', `/items/${byTitle(title).id}/labels/${encodeURIComponent('Heat pump')}`);
  const db = new DatabaseSync(path.join(data, 'read.db'));
  db.exec('PRAGMA busy_timeout = 5000');
  for (const [days, , title, , category, marks] of KEPT) {
    const item = byTitle(title);
    const { kept: copy } = await call('POST', '/memory', { itemId: item.id, category });
    for (const [quote, note] of marks) await call('POST', `/memory/${copy.id}/marks`, { quote, note });
    await call('PATCH', `/items/${item.id}`, { state: 'read' });
    // Only the day changes: the sample is kept today, and the case is about months ago.
    const at = Math.floor(Date.now() / 1000) - days * 86400;
    db.prepare('UPDATE memory SET kept_at = ? WHERE id = ?').run(at, copy.id);
    db.prepare('UPDATE marks SET created_at = ? WHERE memory_id = ?').run(at, copy.id);
    db.prepare('UPDATE item_states SET read_at = ?, touched_at = ? WHERE item_id = ?').run(at, at, item.id);
  }
  for (const [hours, title, change] of TOUCHED) {
    const { id } = byTitle(title), at = Math.floor(Date.now() / 1000) - hours * 3600;
    await call('PATCH', `/items/${id}`, change);
    db.prepare('UPDATE item_states SET read_at = min(read_at, ?), touched_at = ? WHERE item_id = ?').run(at, at, id);
  }
  db.close();
  await call('POST', '/memory/order');
}

/** Enough articles for a map: eight more sources. */
async function season(call) {
  for (const s of STARS) await call('POST', '/sources', { url: `${site(s.slug)}/feed.xml`, folder: 'More' });
}

/** Plays a case's scene; `take` writes a picture of the window. */
async function shoot(scheme, name, scene, call, storageState, post) {
  const open = async (device = {}) => {
    const context = await browser.newContext({ baseURL: APP, storageState, locale: lang === 'it' ? 'it-IT' : 'en-US', timezoneId: morning, colorScheme: scheme, viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2, reducedMotion: 'reduce', ...device });
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    await page.goto('/');
    const take = async (shot) => {
      if (!device.isMobile) await page.mouse.move(1, 1); // no row under the pointer
      await page.waitForTimeout(600);
      await page.screenshot({ path: path.join(out, `${/^(phone|wide)$/.test(name) ? `${shot}${lang === 'en' ? '' : `-${lang}`}` : `learn-${name}${shot && `-${shot}`}`}-${scheme}.png`) });
    };
    return { page, context, take, button: (label) => page.getByRole('button', { name: label }).filter({ visible: true }) };
  };
  await scene(open, call, { scheme, post }).catch(async (e) => {
    if (process.env.FAILED) await browser.contexts().at(-1)?.pages().at(-1)?.screenshot({ path: process.env.FAILED }); // what it looked like
    throw new Error(`${name}, ${scheme}: ${e.message}`);
  });
}

/** The wide pictures of Home and Features. */
async function wide(open, call) {
  const { page, take, button } = await open();
  await take('wide-today');
  await button(WORDS.library).first().click();
  await take('wide-library');
  await page.goto('/memory');
  await take('wide-memory');
  await button(WORDS.explore).first().click();
  await take('wide-explore');
  await page.goto('/settings/opentodo');
  await page.waitForLoadState('networkidle');
  await take('wide-opentodo');
  await page.goto('/settings/services');
  await page.waitForLoadState('networkidle');
  await take('wide-services');
  await edited(page, button, call, take);
  await podcasts(call);
  await page.goto('/podcasts');
  await page.waitForLoadState('networkidle');
  await closePlayer(page);
  await take('wide-podcasts');
  await button(/^The Long Table/).last().click();
  await page.getByText('One guest, one table').first().waitFor();
  await take('wide-podcast');
  await page.goto('/podcasts');
  await button(/^The bell that rings/).first().click();
  await page.getByText('He came at six').waitFor();
  await take('wide-episode');
  await page.goto('/podcasts/next');
  await button(/^30/).click();
  await page.waitForTimeout(1200);
  await take('wide-queue');
  await season(call);
  await page.goto('/galaxy');
  await button(/^Birds/).first().waitFor({ timeout: 60000 });
  await page.waitForTimeout(3000);
  await take('wide-galaxy');
}

/** Holds a finger on an element, as long as a phone takes for a long press. */
async function hold(page, target) {
  const box = await target.boundingBox();
  const at = { pointerType: 'touch', isPrimary: true, pointerId: 1, clientX: box.x + 20, clientY: box.y + 10, bubbles: true };
  await target.dispatchEvent('pointerdown', at);
  await page.waitForTimeout(700);
  await target.dispatchEvent('pointerup', at);
}

/** The phone pictures of Home and Features. */
async function phone(open, call) {
  const { page, take, button } = await open({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const at = async (path, shot) => {
    await page.goto(path);
    await page.waitForLoadState('networkidle');
    if (shot) await take(shot);
  };
  const go = async (place) => {
    await at('/');
    await button(place).last().click(); // the bar at the bottom
  };
  await take('phone-today');
  await hold(page, button(/^The database that fits/).first());
  await page.getByRole('dialog').waitFor();
  await take('phone-why');
  await go(WORDS.explore);
  await button('Harbour Street').last().click();
  await take('phone-watcher');
  await at('/settings/today', 'phone-how');
  await at('/settings/rules');
  await button(/Databases/).first().click();
  await page.getByRole('status').first().waitFor();
  await take('phone-rules');
  await at('/sources', 'phone-sources');
  await button(WORDS.add).first().click();
  await page.getByPlaceholder(WORDS.address).fill(`${site(SCHOOL.slug)}/news`);
  await button(WORDS.look).click();
  await page.getByText('Winter timetable').first().waitFor();
  await take('phone-add');
  await go(WORDS.search);
  await page.getByPlaceholder(WORDS.search).fill('winter');
  await page.waitForTimeout(800);
  await take('phone-search');
  await at('/memory');
  await page.getByRole('button', { name: 'Heat pump', exact: true }).click();
  await take('phone-collection');
  await at('/memory');
  await button(WORDS.all).click();
  await page.getByLabel(WORDS.find).fill('heat pump');
  await button(WORDS.know).click();
  await page.getByText(WORDS.yours).waitFor();
  await take('phone-know');
  await at('/memory');
  await button(WORDS.all).click();
  await button(/The case for writing/).first().click();
  await page.locator('mark').first().waitFor();
  await take('phone-kept');
  await at('/');
  await button(/^Three winters/).first().click();
  await take('phone-article');
  await button(WORDS.later).last().click();
  await page.mouse.move(195, 5); // else the bar's tip shows where the button was
  await take('phone-later');
  await go(WORDS.library);
  await button(WORDS.save).click();
  await page.locator('input[type=file]').setInputFiles(await manualFile());
  await page.getByText('Tern 8 heat pump').first().click();
  await page.getByText('Do not switch it off at night').last().waitFor();
  await take('phone-document');
  await podcasts(call);
  await go(WORDS.search);
  await button(WORDS.filters).click();
  await page.getByRole('button', { name: WORDS.short, exact: true }).click();
  await page.locator('button[aria-pressed]').getByText(WORDS.podcasts, { exact: true }).click();
  await take('phone-filters');
  await at('/memory');
  await button(WORDS.again).first().click();
  await page.getByText(WORDS.soon, { exact: true }).waitFor();
  while (!(await page.getByText('On a cold day').last().isVisible())) await button(WORDS.while).click();
  await button(WORDS.askMe).click();
  await button('boiler').click();
  await button('45').click();
  await page.getByRole('button', { name: WORDS.ok, exact: true }).click();
  await take('phone-again');
  await at('/memory');
  await button(WORDS.all).click();
  await button(/The case for writing/).first().click();
  await page.locator('mark').first().waitFor();
  await button(WORDS.kept).last().click();
  await button(WORDS.share).first().click();
  await page.getByRole('switch').click({ force: true });
  await take('phone-share');
}

/** A morning in five articles. */
async function five(open) {
  const { page, take, button } = await open();
  await take('list');
  await button(/^Three winters/).first().click();
  await take('article');
  await page.goto('/');
  await button('Why these?').scrollIntoViewIfNeeded();
  await take('over');
  await button('Why these?').click();
  await page.getByRole('dialog').waitFor();
  await take('why');
}

/** You read it somewhere, months ago. */
async function find(open) {
  const { page, take, button } = await open();
  await page.goto('/memory');
  await take('front');
  await page.getByPlaceholder('Find an article').fill('heat pump');
  await button(/What do I know about/).waitFor();
  await take('ask');
  await button(/What do I know about/).click();
  await page.getByText('Your words').waitFor();
  await take('know');
  await button(/^Does an old house need/).first().click();
  await page.locator('mark').first().waitFor();
  await take('open');
}

/** Follow one street, not the whole news. */
async function watch(open) {
  const { page, take, button } = await open();
  await button(/^Harbour Street/).first().click();
  await take('found');
  await button(/^A cycle lane by the water/).first().click();
  await take('read');
  await button('Back').first().click();
  await button('Options').click();
  await button('Edit watcher').click();
  await page.getByText('Notify my devices').click();
  await take('tell');
}

/** A decision that takes months: what was kept, put together. */
async function together(open) {
  const { page, take, button } = await open();
  await button(/^Three winters/).first().click();
  const add = page.getByPlaceholder('+ Collection');
  await add.fill('Heat pump');
  await add.press('Enter');
  await button(/Heat pump/).last().waitFor();
  await add.blur();
  await page.mouse.move(640, 400);
  await page.mouse.wheel(0, 900);
  await take('collect');
  await page.goto('/memory');
  await button(/^All you kept/).click();
  await page.getByText('What a heat pump and a small server').first().click();
  await page.locator('mark').first().waitFor();
  await take('but');
  await page.goto('/memory');
  await page.getByRole('button', { name: 'Heat pump', exact: true }).click();
  await page.waitForTimeout(800);
  await take('line');
}

/** A site without a feed: Read follows its page of news. */
async function school(open) {
  const { page, take, button } = await open();
  await page.goto('/sources');
  await button('Add a source').last().click();
  await page.getByLabel('Address').fill(`${site(SCHOOL.slug)}/news`);
  await page.keyboard.press('Enter');
  await page.getByText('Winter timetable').first().waitFor();
  await take('page');
  await button(/^Follow Old Mill/).click();
  await page.getByText('You follow Old Mill School').waitFor();
  await button('Explore').first().click();
  await button('Everything').first().click();
  await look(page, 'source:mill');
  await button(/^Winter timetable/).first().waitFor();
  await take('list');
  await button(/^Winter timetable/).first().click();
  await page.getByText('The bus from the harbour').last().waitFor();
  await take('read');
  await button('Back').first().click();
  await look(page, 'swimming source:mill');
  await button(/^Watch$/).waitFor();
  await take('watch');
}

/** Two hours without a network: what was copied to the device before leaving. */
async function train(open) {
  const { page, context, take, button } = await open();
  await page.goto('/sources');
  await page.getByText('The Long View').last().click();
  await page.getByLabel('Read the whole text').selectOption({ label: 'As soon as it arrives, also offline' });
  await take('choose');
  await page.goto('/settings/sources');
  await page.getByText(/\d+ articles?, \d/).waitFor({ timeout: 40000 });
  await page.waitForTimeout(4000); // the copy goes on for a moment after its first count
  await page.goto('/');
  await page.waitForTimeout(3000);
  await context.setOffline(true);
  await page.reload();
  await button(/^Three winters/).first().waitFor();
  await take('today');
  await button(/^Three winters/).first().click();
  await page.getByRole('article').getByText('Would we do it again').waitFor();
  await take('read');
  await page.goBack();
  await button('Library').first().click();
  await page.getByRole('button', { name: 'Kept', exact: true }).click();
  await page.getByText('The case for writing in the margins').first().click();
  await page.locator('mark').first().waitFor();
  await take('memory');
}

/** The links saved in Pocket for years, from the file it gave. */
async function pocket(open) {
  const { page, take, button } = await open();
  await page.goto('/memory');
  await button('Keep a web page').click();
  await page.locator('input[type=file]').setInputFiles({ name: 'pocket.zip', mimeType: 'application/zip', buffer: pocketFile() });
  await button('Bring them in').waitFor();
  await take('file');
  await button('Bring them in').click();
  const left = page.getByText(/still to read from their pages/);
  await left.waitFor();
  await left.waitFor({ state: 'detached', timeout: 90000 }); // one page every two seconds
  await button(/^travel/).first().click();
  await button('Show more').click();
  await take('memory');
  await look(page, 'night train');
  await button(/What do I know about/).waitFor();
  await page.getByText('A night train is a hotel').first().click();
  await page.locator('mark').first().waitFor();
  await take('open');
}

/** A podcast to read, an article to hear. */
async function listen(open, call) {
  await podcasts(call);
  const { page, context, take, button } = await open();
  // This browser has no voice of its own, as a phone or a laptop has: one that only says when it speaks stands in.
  await context.addInitScript(() => {
    const voice = { name: 'A voice', lang: 'en-US', voiceURI: 'a-voice', localService: true, default: true };
    const synth = Object.assign(new EventTarget(), {
      getVoices: () => [voice],
      speak: (u) => setTimeout(() => u.onstart?.(), 50),
      cancel() {}, pause() {}, resume() {},
    });
    Object.defineProperty(window, 'speechSynthesis', { value: synth });
    window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
  });
  await page.goto('/podcasts');
  await closePlayer(page);
  await take('place');
  await button(/^The bell that rings/).first().click();
  await page.getByText('He came at six').waitFor();
  await take('read');
  await page.getByText('So it stayed').click();
  await page.waitForTimeout(2000);
  await take('follow');
  await page.goto('/');
  await closePlayer(page);
  await button(/^Three winters/).first().click();
  await button('Listen').first().click();
  await page.waitForTimeout(1000);
  await take('article');
}

/** One subject is everywhere: muted for a while. */
async function mute(open, call) {
  CUP.started = true;
  for (const { id } of (await call('GET', '/sources')).sources) await call('POST', `/sources/${id}/refresh`);
  await until('the World Cup', async () => (await call('GET', '/items?show=all&limit=100')).items.filter((i) => /World Cup/.test(i.title)).length > 8);
  const { page, take, button } = await open();
  await button('Explore').first().click();
  await button('Everything').first().click();
  await look(page, '"world cup"');
  await button(/^Mute/).click();
  await page.getByText(/unread articles leave/).waitFor();
  await page.getByText('1 month', { exact: true }).click();
  await take('month');
  await button('Mute').last().click();
  await page.waitForTimeout(1500);
  await page.goto('/');
  await button('Explore').first().click();
  await button('Everything').first().click();
  await page.getByText('A loaf that waits').first().waitFor();
  await take('quiet');
  await page.goto('/settings/rules');
  await page.getByText('Muted', { exact: true }).first().waitFor();
  await take('end');
}

/** Long episodes wait for the weekend: a rule built in blocks. */
async function rules(open, call) {
  await call('POST', '/sources', { url: `${site(LONG.slug)}/feed.xml`, folder: 'Podcasts' });
  const { page, take, button } = await open();
  await page.goto('/settings/rules');
  await button('New rule').click();
  await button('Kind').click();
  await page.getByRole('button', { name: 'Podcast', exact: true }).click();
  await button('Remove the condition Title').click();
  await button('Length').click();
  await page.getByLabel('minutes').fill('30');
  await button('Later').last().click();
  await page.getByRole('radio', { name: 'Weekend' }).check({ force: true });
  await page.getByText('News from the table').waitFor({ state: 'detached' });
  await take('blocks');
  await button('Create the rule').click();
  await page.waitForTimeout(1500);
  await take('list');
  await page.goto('/podcasts');
  await page.getByText('For later').first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  await take('later');
}

/** What a whole season said, on a map. */
async function galaxy(open, call) {
  await season(call);
  const { page, take, button } = await open();
  await page.goto('/galaxy');
  await button(/^Birds/).first().waitFor({ timeout: 60000 });
  await page.waitForTimeout(3000);
  await take('map');
  await button(/^Night train/).first().click();
  await page.waitForTimeout(1500);
  await take('theme');
  await button(/^Which berth to choose/).first().click();
  await page.waitForTimeout(1500);
  await take('article');
}

/** What was underlined on a Kindle, brought in and gone back over. */
async function kindle(open) {
  const { page, take, button } = await open();
  await page.goto('/memory');
  await button('Keep a web page').click();
  await page.locator('input[type=file]').setInputFiles({ name: 'My Clippings.txt', mimeType: 'text/plain', buffer: clippingsFile() });
  await page.getByText(/new highlights/).waitFor();
  await take('file');
  await button('Bring them in').click();
  await button('Show more').click();
  await take('memory');
  await button('Options').click();
  await page.getByText('Go back over a few').last().click();
  await page.getByText('Soon', { exact: true }).waitFor();
  while (!(await page.getByText('Time is but the stream').isVisible())) await button('In a while').click();
  await page.waitForTimeout(500);
  await take('sit');
  await button('Ask me this').click();
  await button('stream').click();
  await button('Save').click();
  await page.waitForTimeout(500);
  await take('hidden');
}

/** The invented manual, as a PDF. */
async function manualFile() {
  const page = await browser.newPage();
  await page.setContent(MANUAL);
  const buffer = await page.pdf({ preferCSSPageSize: true, printBackground: true });
  await page.close();
  return { name: 'tern-8-manual.pdf', mimeType: 'application/pdf', buffer };
}

/** A manual in PDF, read as an article. */
async function manual(open) {
  const file = await manualFile();
  const { page, take, button } = await open();
  await button('Library').first().click();
  await button('Save for later').click();
  await take('add');
  await page.locator('input[type=file]').setInputFiles(file);
  await page.getByText('Tern 8 heat pump').first().click();
  await page.getByText('Clean the filter twice a year').waitFor();
  await take('text');
  await page.getByText('Pages', { exact: true }).click();
  await page.waitForTimeout(2500);
  await page.mouse.move(800, 500);
  await page.mouse.wheel(0, 1900);
  await page.waitForTimeout(1500);
  await take('figure');
  await page.getByText('Text', { exact: true }).click();
  const filter = page.getByText('Clean the filter twice a year');
  await filter.evaluate((p) => {
    p.scrollIntoView({ block: 'center' });
    const text = p.firstChild, range = document.createRange();
    range.setStart(text, 0);
    range.setEnd(text, text.data.indexOf('.') + 1);
    getSelection().removeAllRanges();
    getSelection().addRange(range);
  });
  await button('Highlight').first().click();
  await page.waitForTimeout(1200);
  await take('highlight');
}

/** A short ride: only the episodes that fit in it, kept as a view. */
async function short(open, call) {
  await podcasts(call);
  const { page, take, button } = await open();
  await closePlayer(page);
  await button('Library').first().click();
  await button('Filters').click();
  await take('open');
  await page.getByRole('button', { name: 'Under 15 min', exact: true }).click();
  await page.getByRole('button', { name: 'Podcasts', exact: true }).last().click();
  await page.waitForTimeout(800);
  await take('filters');
  await button('Save view').click();
  await page.waitForTimeout(1500);
  await button('Options').click();
  await button('Pin to the sidebar').first().click();
  await take('view');
}

/** What you underlined, for a friend. */
async function share(open) {
  const { page, take, button } = await open();
  await page.goto('/memory');
  await button(/^All you kept/).click();
  await page.getByText('Does an old house need').first().click();
  await page.locator('mark').first().waitFor();
  await button('Kept').click();
  await button('Share').click();
  await page.getByRole('switch').click({ force: true });
  await page.waitForTimeout(800);
  await take('page');
  const address = await page.getByLabel('Address of the page').inputValue();
  await button('Close').click();
  await page.locator('mark').first().evaluate((m) => m.scrollIntoView({ block: 'center' }));
  await page.locator('mark').first().click();
  await page.waitForTimeout(500);
  await button('Quote as a picture').click();
  await page.waitForTimeout(1200);
  await take('picture');
  await page.goto(address);
  await take('friend');
}

/** A whole Readwise Reader library, from its two files. */
async function reader(open) {
  const files = readerFiles((await manualFile()).buffer);
  const { page, take, button } = await open();
  await page.goto('/memory');
  await button('Keep a web page').click();
  await page.locator('input[type=file]').setInputFiles(files);
  await button('Bring them in').waitFor();
  await page.waitForTimeout(500);
  await take('files');
  await button('Bring them in').click();
  await page.waitForTimeout(3000);
  await button('Show more').click();
  await take('after');
  await page.goto('/library?show=toread');
  await page.waitForTimeout(800);
  await take('later');
}

/** The player at the foot of the page holds the last episode until it is closed. */
async function closePlayer(page) {
  await page.waitForTimeout(1000);
  const close = page.getByRole('button', { name: WORDS.closePlayer }).last();
  if (await close.isVisible()) await close.click();
}

/** A newsletter one pays for: its first lines, the letters from the mailbox, and the browser extension on its site. */
async function paid(open, call, { scheme, post }) {
  const at = site(PAID.slug), address = 'robin@robin.example', [title, next] = PAID.articles.map((a) => a[1]);
  await call('POST', '/sources', { url: `${at}/feed.xml`, folder: 'Work' });
  const { page, take, button } = await open();
  const read = async (shot) => {
    await page.goto('/');
    await button('Work').first().click();
    await button(title).first().click();
    await page.locator('p', { hasText: 'A colleague invites you' }).last().waitFor();
    await take(shot);
  };
  await read('first');

  const mail = mailbox(post, LETTERS);
  await page.goto('/sources');
  await button(WORDS.add).first().click();
  await page.getByText('Newsletter', { exact: true }).last().click();
  await page.getByPlaceholder('name@example.com').fill(address);
  await page.locator('input[type=password]').fill('an app password');
  await page.getByRole('button', { name: 'Connect', exact: true }).click();
  await page.getByText(PAID.name).last().waitFor();
  await page.getByText('Harbour Books').click(); // a shop's letters stay in the mail
  await take('mail');
  mail.close();

  // The extension in a browser of its own. A test cannot answer the browser's question, so this copy may already open the site.
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'read-extension-')), copy = path.join(dir, 'extension');
  fs.cpSync(process.env.OTR_EXTENSION, copy, { recursive: true });
  const manifest = path.join(copy, 'manifest.json');
  fs.writeFileSync(manifest, JSON.stringify({ ...JSON.parse(fs.readFileSync(manifest, 'utf8')), host_permissions: [`${at}/*`, `${APP}/*`] }));
  const { secret: token } = await call('POST', '/tokens', { name: 'Browser extension' });
  const own = await chromium.launchPersistentContext(path.join(dir, 'profile'), { ...(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : { channel: 'chromium' }), viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2, colorScheme: scheme, locale: 'en-US', args: [`--disable-extensions-except=${copy}`, `--load-extension=${copy}`] });
  try {
    const worker = own.serviceWorkers()[0] ?? (await own.waitForEvent('serviceworker'));
    await until('the extension', () => worker.evaluate(() => !!globalThis.chrome?.storage));
    await worker.evaluate((kept) => chrome.storage.local.set(kept), { address: APP, token });
    const [name, value] = PAID.member.split('=');
    await own.addCookies([{ name, value, url: at }]);
    const letter = own.pages()[0];
    const visit = (name) => letter.goto(`${at}/${name.toLowerCase().replace(/ /g, '-')}`);
    await visit(title);
    // Playwright cannot see the extension's own window: here it is a tab, told that the letter is the page in front.
    const popup = await own.newPage();
    await popup.addInitScript((url) => {
      const all = chrome.tabs.query.bind(chrome.tabs);
      chrome.tabs.query = () => all({ url });
    }, `${at}/*`);
    await popup.goto(new URL('/popup.html', worker.url()).href);
    await popup.getByText('Saved under Later').waitFor();
    await popup.locator('#always').check();
    await popup.waitForTimeout(500);
    const [under, over] = [await letter.screenshot(), await popup.locator('body').screenshot()].map((b) => `data:image/png;base64,${b.toString('base64')}`);
    await visit(next); // from now on, opening an article is enough
    await until('the next article, whole', async () => JSON.stringify(await call('GET', `/items?q=${encodeURIComponent('again in June')}&show=all`)).includes(next));
    // The popup is a window of the browser, which a picture of the page leaves out: here it is where the browser shows it.
    const both = await own.newPage();
    await both.setContent(`<body style="margin:0"><img src="${under}" style="width:1280px;display:block"><img src="${over}" style="position:fixed;top:8px;right:24px;width:320px;border-radius:12px;box-shadow:0 0 0 1px #0002,0 12px 40px #0006">`);
    await both.waitForTimeout(300);
    await both.screenshot({ path: path.join(out, `learn-paid-site-${scheme}.png`) });
  } finally {
    await own.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
  await read('whole');
}

/** A source, by its name. */
async function byName(call, name) {
  return (await call('GET', '/sources')).sources.find((s) => s.title === name || s.name === name);
}

/** A price that falls: the page of a shop, followed. */
async function price(open, call) {
  const { page, take, button } = await open();
  await page.goto('/sources');
  await button(WORDS.add).first().click();
  await page.getByPlaceholder(WORDS.address).fill(site(SHOP.slug));
  await button(WORDS.look).click();
  await page.getByText('€49').first().waitFor();
  await take('what');
  await button('Tell me when it changes').click();
  await page.waitForTimeout(1500);
  const { id } = await byName(call, SHOP.name);
  await call('POST', `/sources/${id}/refresh`);
  SHOP.price = '39.00';
  await call('POST', `/sources/${id}/refresh`);
  await page.goto('/');
  await button('Explore').first().click();
  await button('Everything').first().click();
  await button(/^€49 → €39/).first().waitFor();
  await take('list');
  await button(/^€49 → €39/).first().click();
  await page.locator('ins').first().waitFor();
  await take('open');
}

/** New sites on a subject, and then every new article on it. */
async function garden(open) {
  const { page, take, button } = await open();
  await page.goto('/explore');
  const field = page.getByPlaceholder('Find sites about a subject');
  await field.fill(SUBJECT);
  await field.press('Enter');
  await page.getByRole('radio', { name: /SearXNG/ }).check({ force: true });
  await take('engine');
  await page.getByLabel('Address of your SearXNG').fill(site('search.robin'));
  await button('Connect and search').click();
  await page.getByText('4 new sites found.').waitFor({ timeout: 45000 });
  await take('sites');
  await button('Follow Pots and Rain').click();
  await page.waitForTimeout(1500);
  await button('Follow this subject on the whole web').click();
  await page.waitForTimeout(1000);
  await take('subject');
  await button(/^(Watch|Save|Follow this subject|Add)$/).last().click();
  await page.waitForTimeout(12000);
  await page.goto('/');
  await button(new RegExp(SUBJECT)).first().click();
  await page.waitForTimeout(1500);
  await take('found');
}

/** Back from a holiday, with everything unread. */
async function pile(open, call) {
  await season(call);
  for (const slug of PAPERS) await call('POST', '/sources', { url: `${site(slug)}/feed.xml`, folder: 'City' });
  await call('POST', '/today/again?days=14');
  const { page, take, button } = await open();
  await page.getByText('Welcome back').waitFor();
  await take('back');
  await button('Explore').first().click();
  await button('Everything').first().click();
  await button('+2 sources').first().waitFor({ timeout: 20000 });
  await button('+2 sources').first().click();
  await page.waitForTimeout(600);
  await take('once');
  await button('Select').first().click();
  const rows = page.getByRole('checkbox').filter({ visible: true });
  await rows.nth(1).click();
  await rows.nth(3).click({ modifiers: ['Shift'] });
  await take('some');
  await button('Select all').click();
  await page.waitForTimeout(400);
  await take('from');
  await page.getByRole('menuitem', { name: 'Slow Kitchen' }).click();
  await page.waitForTimeout(800);
  await take('all');
  await button('Later').last().click();
  await page.waitForTimeout(400);
  await page.getByRole('menuitem', { name: /At the weekend|Tomorrow morning/ }).last().click(); // on a Friday, tomorrow is the weekend
  await page.waitForTimeout(800);
  await take('undo');
}

/** Ten years of a blog, brought in. */
async function blog(open, call) {
  await call('POST', '/sources', { url: `${site(BRIDGES.slug)}/feed.xml`, folder: 'Curious' });
  const { page, take, button } = await open();
  await page.goto('/sources');
  await page.getByText(BRIDGES.name).last().click();
  const on = page.getByRole('switch', { name: 'Whole archive' });
  await on.scrollIntoViewIfNeeded();
  await on.click({ force: true });
  await page.waitForTimeout(7000);
  await take('on');
  await until('the archive', async () => (await byName(call, BRIDGES.name))?.archive?.state === 'done').catch(() => {});
  await until('the archive', async () => (await byName(call, BRIDGES.name))?.archive?.state === 'done');
  await page.goto('/sources');
  await page.getByText(BRIDGES.name).last().click();
  await page.getByRole('switch', { name: 'Whole archive' }).scrollIntoViewIfNeeded();
  await take('done');
  await page.goto('/');
  await button('Explore').first().click();
  await button('Everything').first().click();
  await look(page, 'drawbridge');
  await page.waitForTimeout(1200);
  await take('search');
  await page.goto('/library?show=new');
  await button('Source').click();
  await button(BRIDGES.name).last().click();
  await page.waitForTimeout(800);
  await button('Date').click();
  await page.locator('section[aria-label="2021"] button').first().click();
  await page.waitForTimeout(1000);
  await take('month');
}

/** Looks for something: every list's search opens the Library's. */
async function look(page, words) {
  await page.goto('/library');
  await page.getByPlaceholder('Find an article').fill(words);
}

/** What is kept, in the notes one already has. */
async function notes(open, call) {
  const { page, take, button } = await open();
  await page.goto('/settings/services');
  await page.waitForLoadState('networkidle');
  await take('services');
  await page.getByRole('button', { name: 'Connect', exact: true }).nth(1).click();
  await page.getByLabel('Folder address').fill(`${site('cloud.robin')}/remote.php/dav/files/robin/Notes/Read`);
  await page.getByLabel('Name', { exact: true }).fill('robin');
  await page.getByLabel('Password').fill('an app password');
  await take('folder');
  await page.getByRole('button', { name: 'Connect', exact: true }).nth(1).click();
  await until('the files', async () => CLOUD.size >= KEPT.length);
  await page.waitForTimeout(6000);
  await page.reload();
  await page.waitForLoadState('networkidle');
  await take('sent');
  if (process.env.FILES) for (const [name, text] of CLOUD) console.log(`== ${name}\n${text}`);
}

/** An hour on foot, lined up before leaving. */
async function queue(open, call) {
  await podcasts(call);
  const { page, take, button } = await open();
  await page.goto('/podcasts');
  await page.waitForLoadState('networkidle');
  await closePlayer(page);
  await button(/^The Long Table/).last().click();
  await page.getByText('One guest, one table').first().waitFor();
  await button(/^Why and what to do: What a bridge builder/).scrollIntoViewIfNeeded();
  await button(/^Why and what to do: What a bridge builder/).click();
  await page.waitForTimeout(500);
  await take('add');
  await button('Add to Up next').last().click();
  await page.waitForTimeout(800);
  await page.goto('/podcasts/next');
  await page.waitForLoadState('networkidle');
  await button('30 min').click();
  await page.waitForTimeout(1200);
  await take('line');
}

/** A long article by the page, as a book. */
async function pages(open, call) {
  await call('POST', '/sources', { url: `${site(EDIT.slug)}/feed.xml`, folder: 'City' });
  const { page, take, button } = await open();
  await button('City').first().click();
  await button(new RegExp(`^${NIGHT}`)).first().click();
  await button('Text size, spacing and type').click();
  await page.waitForTimeout(500);
  await take('menu');
  await page.getByText('Pages', { exact: true }).click();
  await page.keyboard.press('Escape');
  await page.waitForTimeout(1500);
  await take('first');
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(1000);
  await take('spread');
}

/** An article that was edited after it was read. */
async function edited(page, button, call, take) {
  await call('POST', '/sources', { url: `${site(EDIT.slug)}/feed.xml`, folder: 'City' });
  await page.goto('/');
  await button('City').first().click();
  await button(new RegExp(`^${EDIT.title}`)).first().click();
  await page.waitForTimeout(1200);
  EDIT.done = true;
  await call('POST', `/sources/${(await byName(call, EDIT.name)).id}/refresh`);
  await page.goto('/library');
  await button(new RegExp(EDIT.title)).first().click();
  await page.locator('summary').first().click();
  await page.locator('ins').first().waitFor();
  await take('wide-edited');
}
