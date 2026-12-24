// Copies Read's OpenAPI description into src/data/openapi.json, from which /docs/api/ is built.
// Source: docs/openapi.json of a release, or of the app's main branch without an argument: npm run api:sync [-- v0.7.0]
import fs from 'node:fs';
const url = `https://raw.githubusercontent.com/OpenTodoApp/OpenTodoRead/${process.argv[2] ?? 'main'}/docs/openapi.json`;
const res = await fetch(url);
if (!res.ok) throw new Error(`${url}: ${res.status}`);
const doc = await res.json();
if (!doc.openapi || !doc.paths) throw new Error('not an OpenAPI description');
fs.writeFileSync(new URL('../src/data/openapi.json', import.meta.url), JSON.stringify(doc, null, 2) + '\n');
console.log(`openapi.json: ${Object.keys(doc.paths).length} paths, version ${doc.info?.version}`);
