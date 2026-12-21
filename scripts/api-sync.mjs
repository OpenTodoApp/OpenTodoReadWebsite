// Copies Read's OpenAPI description into src/data/openapi.json, from which /docs/api/ is built.
// Source: the app's main branch (docs/openapi.json), as the site describes main. Run: npm run api:sync
import fs from 'node:fs';
const url = 'https://raw.githubusercontent.com/OpenTodoApp/OpenTodoRead/main/docs/openapi.json';
const res = await fetch(url);
if (!res.ok) throw new Error(`${url}: ${res.status}`);
const doc = await res.json();
if (!doc.openapi || !doc.paths) throw new Error('not an OpenAPI description');
fs.writeFileSync(new URL('../src/data/openapi.json', import.meta.url), JSON.stringify(doc, null, 2) + '\n');
console.log(`openapi.json: ${Object.keys(doc.paths).length} paths, version ${doc.info?.version}`);
