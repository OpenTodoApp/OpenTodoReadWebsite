// Copies the guide of Read (docs/guide/*.md in the app's repository, in English, and in Italian in it/) into
// src/content/guide/<language>, from which /docs/guide/ and /it/docs/guide/ are built. The app opens the same pages from the question marks beside its titles, and links here.
// Source: a release, the app's main branch (without an argument) or a checkout: npm run guide:sync [-- v0.7.0 | ../OpenTodoRead]
import fs from 'node:fs';
import path from 'node:path';
const from = process.argv[2] ?? 'main';
const local = fs.existsSync(from) && from;
const get = async (name) => {
  if (local) return fs.readFileSync(path.join(local, 'docs/guide', name), 'utf8');
  const url = `https://raw.githubusercontent.com/OpenTodoApp/OpenTodoRead/${from}/docs/guide/${name}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return res.text();
};
// The README lists the pages, in order.
const pages = [...(await get('README.md')).matchAll(/^- \[.+\]\(([a-z-]+)\.md\)$/gm)].map((m) => m[1]);
if (!pages.length) throw new Error('no pages in the README of the guide');
const out = new URL('../src/content/guide/', import.meta.url);
// English at the root of docs/guide, Italian in it/: the same pages.
const texts = await Promise.all(['en', 'it'].map(async (lang) => [lang, await Promise.all(pages.map((p) => get(`${lang === 'en' ? '' : `${lang}/`}${p}.md`)))]));
fs.rmSync(out, { recursive: true, force: true });
for (const [lang, bodies] of texts) {
  fs.mkdirSync(new URL(`${lang}/`, out), { recursive: true });
  pages.forEach((p, i) => {
    const [title, ...body] = bodies[i].split('\n');
    if (!title.startsWith('# ')) throw new Error(`${lang}/${p}.md: the first line is not a title`);
    // The other pages of the guide by their address here.
    const text = body.join('\n').trim().replace(/\]\(([a-z-]+)\.md(#[^)]+)?\)/g, `](${lang === 'en' ? '' : `/${lang}`}/docs/guide/$1/$2)`);
    fs.writeFileSync(new URL(`${lang}/${p}.md`, out), `---\ntitle: ${JSON.stringify(title.slice(2))}\norder: ${i + 1}\n---\n\n${text}\n`);
  });
}
console.log(`guide: ${pages.length} pages, in English and Italian`);
