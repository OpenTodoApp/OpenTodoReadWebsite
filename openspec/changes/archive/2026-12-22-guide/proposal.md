## Why

Read's app opens a page of a guide from the question mark beside each title (the maintainer, 2026-12-22: help tied to the repository and the website, as OpenTodo). The website has to show the same pages.

## What Changes

- `/docs/guide/` and a page for each page of the app's `docs/guide`, copied by `npm run guide:sync`.

## Impact

- `src/content/guide/`, `src/pages/docs/guide/`, `scripts/guide-sync.mjs`. No dependency.
