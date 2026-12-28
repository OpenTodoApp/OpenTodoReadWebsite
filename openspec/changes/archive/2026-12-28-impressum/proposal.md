## Why

The maintainer asked (2026-12-28) for an Impressum, the legal notice expected of websites run from Germany, on every website of the project. Read's has none.

## What Changes

- `/impressum/` and `/it/impressum/`: the name, postal address and email address the maintainer gave, word for word, as on open-todo.app.
- An "Impressum" link in the last line of the footer of every page.

## Impact

`src/views/Impressum.astro` and its two pages, `src/components/SiteFooter.astro`, `src/lib/site.ts`, `src/i18n/`. No new dependency.
