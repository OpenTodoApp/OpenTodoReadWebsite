// Checks the built site (dist/): every page has a title, a description, a canonical link, a social
// image and exactly one <h1>; every video is ours, small, captioned and waits to be played; every image has alt; every internal link and anchor leads to a built page;
// no script comes from another origin but the self-hosted analytics; no emoji is used as an icon.
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'node-html-parser';

// The one script allowed from elsewhere: the self-hosted Umami of src/lib/site.ts.
const ANALYTICS = 'https://analytics.pixari.dev/script.js';
const root = path.resolve(process.argv[2] ?? 'dist');
const pages = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') && pages.push(path.join(d, e.name))));
walk(root);
const problems = [];
const docs = new Map(pages.map((f) => [f, parse(fs.readFileSync(f, 'utf8'))]));
const urlOf = (f) => '/' + path.relative(root, f).replace(/index\.html$/, '').replace(/\\/g, '/');
const byUrl = new Map(pages.map((f) => [urlOf(f), f]));
const emoji = /\p{Extended_Pictographic}/u;
for (const [file, doc] of docs) {
  const at = urlOf(file);
  const need = (ok, what) => ok || problems.push(`${at}: ${what}`);
  need(doc.querySelector('title')?.text.trim(), 'no <title>');
  need(doc.querySelector('meta[name=description]')?.getAttribute('content'), 'no description');
  need(doc.querySelector('link[rel=canonical]'), 'no canonical link');
  need(doc.querySelector('meta[property="og:image"]'), 'no social image');
  need(doc.querySelectorAll('h1').length === 1, `${doc.querySelectorAll('h1').length} <h1>`);
  for (const img of doc.querySelectorAll('img')) need(img.hasAttribute('alt'), `an image without alt (${img.getAttribute('src')})`);
  for (const v of doc.querySelectorAll('video')) {
    for (const a of ['controls', 'muted', 'playsinline']) need(v.hasAttribute(a), `a video without ${a}`);
    need(!v.hasAttribute('autoplay') && v.getAttribute('preload') === 'none', 'a video that loads or plays on its own');
    need(v.querySelector('track[kind=captions]'), 'a video without captions');
    const files = [v.getAttribute('poster'), ...v.querySelectorAll('source, track').map((s) => s.getAttribute('src'))];
    for (const src of files) {
      const f = path.join(root, (src ?? '').split('?')[0]);
      if (!src?.startsWith('/media/') || !fs.existsSync(f)) problems.push(`${at}: no video file ${src}`);
      else need(fs.statSync(f).size <= 6 * 1024 * 1024, `${src} is larger than 6 MB`);
    }
  }
  for (const s of doc.querySelectorAll('script[src]')) need(s.getAttribute('src').startsWith('/') || s.getAttribute('src') === ANALYTICS, `a script from another origin (${s.getAttribute('src')})`);
  const text = doc.querySelector('body')?.textContent ?? '';
  need(!emoji.test(text.replace(/[✓→←↗©]/g, '')), 'an emoji in the text: use <Icon>');
  for (const a of doc.querySelectorAll('a[href]')) {
    const href = a.getAttribute('href');
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    const [p, hash] = href.split('#');
    const target = byUrl.get(p || at) ?? (fs.existsSync(path.join(root, p)) && !fs.statSync(path.join(root, p)).isDirectory() ? 'file' : undefined);
    if (!target) { problems.push(`${at}: broken link ${href}`); continue; }
    if (hash && target !== 'file' && !docs.get(target).getElementById(hash)) problems.push(`${at}: no #${hash} on ${p || at}`);
  }
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`check-dist: ${pages.length} pages fine`);
