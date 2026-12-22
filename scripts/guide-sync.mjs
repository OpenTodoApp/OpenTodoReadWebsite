// Copies the guide of Read (docs/guide/*.md in the app's repository, in English) into src/content/guide, from which
// /docs/guide/ is built. The app opens the same pages from the question marks beside its titles, and links here.
// Source: the app's main branch, or a checkout: npm run guide:sync [-- ../OpenTodoRead]
import fs from 'node:fs';
import path from 'node:path';
const local = process.argv[2];
const get = async (name) => {
  if (local) return fs.readFileSync(path.join(local, 'docs/guide', name), 'utf8');
  const url = `https://raw.githubusercontent.com/OpenTodoApp/OpenTodoRead/main/docs/guide/${name}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return res.text();
};
// The README lists the pages, in order.
const pages = [...(await get('README.md')).matchAll(/^- \[.+\]\(([a-z-]+)\.md\)$/gm)].map((m) => m[1]);
if (!pages.length) throw new Error('no pages in the README of the guide');
const texts = await Promise.all(pages.map((p) => get(`${p}.md`)));
const out = new URL('../src/content/guide/', import.meta.url);
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
pages.forEach((p, i) => {
  const [title, ...body] = texts[i].split('\n');
  if (!title.startsWith('# ')) throw new Error(`${p}.md: the first line is not a title`);
  // The other pages of the guide by their address here.
  const text = body.join('\n').trim().replace(/\]\(([a-z-]+)\.md\)/g, '](/docs/guide/$1/)');
  fs.writeFileSync(new URL(`${p}.md`, out), `---\ntitle: ${JSON.stringify(title.slice(2))}\norder: ${i + 1}\n---\n\n${text}\n`);
});
console.log(`guide: ${pages.length} pages`);
