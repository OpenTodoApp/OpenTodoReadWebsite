// The pictures of the app, for Home, Features and Learn: starts a real OpenTodo Read on an empty folder, gives it the made-up sources of sample.mjs and
// photographs the screens of each case, in light and dark, into src/assets/shots/ (2x): phone-* and wide-* for Home and
// Features, learn-* for Learn.
//
//   OTR_BIN=/path/to/opentodoread node scripts/learn/shoot.mjs [case ...]
//
//   SHOT_LANG=it OTR_BIN=… node scripts/learn/shoot.mjs   phone-* and wide-* in Italian, <name>-it-*.png
//
// Build the app first, in OpenTodoRead: (cd web && npm ci && npm run build) && go build -o /tmp/opentodoread ./cmd/opentodoread
// The made-up sites have addresses of their own, on port 80 of this computer. Once, add to /etc/hosts:
//
//   127.0.0.1 warm-house.example slow-kitchen.example plain-systems.example on-call.example harbour-post.example two-wheels.example field-letter.example the-long-view.example old-mill-school.example low-tide-radio.example
//
// SERVE=1 leaves the app running after the seed, to look around or to film: the address and the sign-in are printed.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { chromium } from '@playwright/test';
import { CUP, KEPT, PODCAST, ROUTE, SCHOOL, SOURCES, answer, pocketFile, site } from './sample.mjs';

const bin = process.env.OTR_BIN;
if (!bin) throw new Error('OTR_BIN: the path of the app to photograph (see the top of this file)');
const APP = 'http://127.0.0.1:4402';
const ACCOUNT = { name: 'Robin', email: 'robin@example.com', password: 'a long sample password', code: 'sample-setup-code' };
const out = path.resolve('src/assets/shots');
const only = process.argv.slice(2);
const lang = process.env.SHOT_LANG ?? 'en';
/** What the pictures of the pages look for in the app, in each language. */
const WORDS = {
  en: { card: /^The database that fits in one file/, why: /^Why and what to do: The database/, later: /^Later/, ask: 'Ask or search', search: 'Search what you follow', memory: /^Memory/, find: 'Search texts, highlights and notes', know: /^What do I know about/, yours: 'Your words', add: /^Add a source/, address: 'https://go.dev/blog', look: 'Look' },
  it: { card: /^The database that fits in one file/, why: /^Perché e cosa farne: The database/, later: /^Più tardi/, ask: 'Chiedi o cerca', search: 'Cerca in quello che segui', memory: /^Memoria/, find: 'Cerca nel testo, nelle sottolineature e nelle note', know: /^Cosa so di/, yours: 'Le tue parole', add: /^Aggiungi una fonte/, address: 'https://go.dev/blog', look: 'Guarda' },
}[lang];
/** Nine in the morning somewhere, whatever the time here: "Tonight" is there to choose, and the day's articles are of today. */
const hours = 9 - new Date().getUTCHours();
const morning = `Etc/GMT${hours > 0 ? '-' : '+'}${Math.abs(hours)}`; // its sign is the other way round

const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
const web = http.createServer((req, res) => {
  const page = answer(`http://${req.headers.host}${req.url}`);
  if (!page) return void res.writeHead(404).end();
  res.writeHead(200, { 'Content-Type': page.type }).end(page.body);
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
  // A scene reads and puts off articles, so each scheme starts from an app of its own.
  for (const scheme of process.env.SERVE ? ['light'] : ['light', 'dark']) await run(scheme);
} finally {
  await browser.close();
  web.close();
}

async function run(scheme) {
  CUP.started = false;
  const data = fs.mkdtempSync(path.join(os.tmpdir(), 'read-learn-'));
  const app = spawn(bin, { stdio: ['ignore', 'ignore', 'inherit'], env: { PATH: process.env.PATH, HOME: data, OTR_DATA_DIR: data, OTR_ADDR: '127.0.0.1:4402', OTR_PUBLIC_URL: APP, OTR_ALLOW_PRIVATE: 'true', OTR_SETUP_CODE: ACCOUNT.code, OTR_BACKUPS: '0', OTR_LOG_LEVEL: 'error' } });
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
      await shoot(scheme, call, await owner.storageState());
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
  const kept = new Map();
  const db = new DatabaseSync(path.join(data, 'read.db'));
  db.exec('PRAGMA busy_timeout = 5000');
  for (const [days, , title, , category, marks] of KEPT) {
    const item = byTitle(title);
    const { kept: copy } = await call('POST', '/memory', { itemId: item.id, category });
    for (const [quote, note] of marks) await call('POST', `/memory/${copy.id}/marks`, { quote, note });
    await call('PATCH', `/items/${item.id}`, { read: true });
    kept.set(title, copy.id);
    // Only the day changes: the sample is kept today, and the case is about months ago.
    const at = Math.floor(Date.now() / 1000) - days * 86400;
    db.prepare('UPDATE memory SET kept_at = ? WHERE id = ?').run(at, copy.id);
    db.prepare('UPDATE marks SET created_at = ? WHERE memory_id = ?').run(at, copy.id);
  }
  db.close();
  await call('POST', '/memory/order');
  const { route } = await call('POST', '/routes', { title: 'Is a heat pump right for our house?' });
  for (const [title, bond, text] of ROUTE) await call('POST', `/routes/${route.id}/steps`, { keptId: kept.get(title), bond, text });
}

/** Plays each case's scene; `take` writes a picture of the window. */
async function shoot(scheme, call, storageState) {
  for (const [name, scene] of Object.entries(lang === 'it' ? { phone, wide } : { phone, wide, five, find, watch, route, end, school, train, pocket, mute, listen })) {
    if (only.length && !only.includes(name)) continue;
    const open = async (device = {}) => {
      const context = await browser.newContext({ baseURL: APP, storageState, locale: lang === 'it' ? 'it-IT' : 'en-US', timezoneId: morning, colorScheme: scheme, viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2, reducedMotion: 'reduce', ...device });
      const page = await context.newPage();
      page.setDefaultTimeout(8000);
      await page.goto('/');
      const take = async (shot) => {
        await page.waitForTimeout(600);
        await page.screenshot({ path: path.join(out, `${/^(phone|wide)$/.test(name) ? `${shot}${lang === 'en' ? '' : `-${lang}`}` : `learn-${name}${shot && `-${shot}`}`}-${scheme}.png`) });
      };
      return { page, context, take, button: (label) => page.getByRole('button', { name: label }).filter({ visible: true }) };
    };
    await scene(open, call).catch(async (e) => {
      throw new Error(`${name}, ${scheme}: ${e.message}`);
    });
  }
}

/** The wide pictures of Home and Features. */
async function wide(open) {
  const { page, take, button } = await open();
  await button(/^Three winters/).first().click();
  await take('wide-today');
  await page.goto('/settings/opentodo');
  await page.waitForLoadState('networkidle');
  await take('wide-opentodo');
  await page.goto('/routes');
  await button(/^Is a heat pump right/).click();
  await button(/^What a heat pump and a small server/).waitFor();
  await take('wide-route');
  await page.goto('/');
  await button(WORDS.memory).first().click();
  await page.getByText('The case for writing in the margins').first().click();
  await page.locator('mark').first().waitFor();
  await take('wide-memory');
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
async function phone(open) {
  const { page, take, button } = await open({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await take('phone-today');
  // On a phone a card's actions and its reasons open by holding it (0.6.0): a finger held still on the title.
  await hold(page, button(WORDS.card).first());
  await page.getByRole('dialog').waitFor();
  await take('phone-why');
  await page.keyboard.press('Escape');
  const at = async (path, shot) => {
    await page.goto(path);
    await page.waitForLoadState('networkidle');
    await take(shot);
  };
  await at('/settings/today', 'phone-how');
  await page.goto('/sources');
  await button('Menu').click();
  await button(/^Harbour Street/).first().click();
  await take('phone-watcher');
  await at('/sources', 'phone-sources');
  await button(WORDS.add).first().click();
  await page.getByPlaceholder(WORDS.address).fill(`${site(SCHOOL.slug)}/news`);
  await button(WORDS.look).click();
  await page.getByText('Winter timetable').first().waitFor();
  await take('phone-add');
  await page.goto('/');
  await button(WORDS.ask).first().click();
  await page.getByPlaceholder(WORDS.search).fill('winter');
  await page.waitForTimeout(800);
  await take('phone-search');
  await page.goto('/routes');
  await button(/^Is a heat pump right/).click();
  await button(/^What a heat pump and a small server/).waitFor();
  await take('phone-route');
  await page.goto('/');
  await button(WORDS.memory).first().click();
  await page.getByPlaceholder(WORDS.find).fill('heat pump');
  await button(WORDS.know).click();
  await page.getByText(WORDS.yours).waitFor();
  await take('phone-know');
  await page.goto('/');
  await button(WORDS.memory).first().click();
  await page.getByText('The case for writing in the margins').first().click();
  await page.locator('mark').first().waitFor();
  await take('phone-kept');
  await page.goto('/');
  await button(/^Three winters/).first().click();
  await take('phone-article');
  await page.goto('/');
  await button(/^A loaf that waits/).first().click();
  await button(WORDS.later).click();
  await take('phone-later');
}

/** A morning in five articles. */
async function five(open) {
  const { page, take, button } = await open();
  await take('list');
  await button(/^Three winters/).first().click();
  await take('article');
  const row = page.locator('li', { hasText: 'A loaf that waits for you' }).first();
  await row.hover();
  await row.getByRole('button', { name: /^Later/ }).click();
  await take('later');
}

/** You read it somewhere, months ago. */
async function find(open) {
  const { page, take, button } = await open();
  await button('Memory').click();
  await page.getByPlaceholder('Search texts, highlights and notes').fill('heat pump');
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
  await button('Edit watcher').click();
  await page.getByText('Notify my devices').click();
  await take('tell');
}

/** A decision that takes months: a route through what was kept. */
async function route(open) {
  const { page, take, button } = await open();
  await button('Routes').first().click();
  await button(/^Is a heat pump right/).click();
  await button(/^What a heat pump and a small server/).waitFor();
  await take('line');
  await button(/^What a heat pump and a small server/).click();
  await take('turn');
  await page.goto('/');
  await button(/^Three winters/).first().click();
  await button('Keep').click();
  const card = button(/^Is a heat pump right/);
  await card.waitFor();
  await take('continue');
  await card.click();
  await page.goto('/routes');
  await button(/^Is a heat pump right/).click();
  await button('Walk it').click();
  await button('The stop after').click();
  await take('walk');
}

/** The five are read, one of them kept: last, because nothing is left to read after it. */
async function end(open, call) {
  const { page, take, button } = await open();
  const { picks } = await call('GET', '/today');
  for (const p of picks.filter((p) => !p.read)) await button(p.title).first().click();
  await call('POST', '/memory', { itemId: picks[0].id });
  await page.goto('/');
  await take('');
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
  await button(/^Winter timetable/).first().click();
  await page.getByText('The bus from the harbour').waitFor();
  await take('read');
  await button('Everything').first().click();
  await page.getByPlaceholder('Search what you follow').fill('swimming source:mill');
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
  await button(/^Curious/).first().click();
  await button(/^Why we remember/).first().click();
  await page.getByRole('article').getByText('Memory keeps edges').waitFor();
  await take('read');
  await button('Memory').first().click();
  await page.getByText('The case for writing in the margins').first().click();
  await page.locator('mark').first().waitFor();
  await take('memory');
}

/** The links saved in Pocket for years, from the file it gave. */
async function pocket(open) {
  const { page, take, button } = await open();
  await button('Memory').first().click();
  await button('Keep a web page').click();
  await page.locator('input[type=file]').setInputFiles({ name: 'pocket.zip', mimeType: 'application/zip', buffer: pocketFile() });
  await button('Bring them in').waitFor();
  await take('file');
  await button('Bring them in').click();
  const left = page.getByText(/still to read from their pages/);
  await left.waitFor();
  await left.waitFor({ state: 'detached', timeout: 90000 }); // one page every two seconds
  await button(/^travel/).first().click();
  await take('memory');
  await page.getByPlaceholder('Search texts, highlights and notes').fill('night train');
  await button(/What do I know about/).waitFor();
  await page.getByText('A night train is a hotel').first().click();
  await page.locator('mark').first().waitFor();
  await take('open');
}

/** A podcast to read, an article to hear. */
async function listen(open, call) {
  await call('POST', '/sources', { url: `${site(PODCAST.slug)}/feed.xml`, folder: 'Curious' });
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
  await page.reload();
  await button(/^Curious/).first().click();
  await button(/^The bell that rings/).first().click();
  await page.getByText('It is five to six').waitFor();
  await take('read');
  await page.getByText('He came at six').click();
  await page.waitForTimeout(2000);
  await take('follow');
  await button('Close the player').first().click();
  await button(/^The bird that learned/).first().click();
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
  await button('Everything').first().click();
  await page.getByPlaceholder('Search what you follow').fill('"world cup"');
  await button(/^Mute/).click();
  await page.getByText(/unread articles leave/).waitFor();
  await page.getByText('1 month', { exact: true }).click();
  await take('month');
  await button('Mute').last().click();
  await page.waitForTimeout(1500);
  await page.goto('/');
  await button('Everything').first().click();
  await page.getByText('A loaf that waits').first().waitFor();
  await take('quiet');
  await page.goto('/settings/rules');
  await page.getByText('Muted', { exact: true }).first().waitFor();
  await take('end');
}
