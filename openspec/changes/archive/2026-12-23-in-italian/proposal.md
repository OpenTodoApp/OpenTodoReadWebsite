## Why

The app speaks English and Italian, and its guide is written in both, but this site is in English only.

## What Changes

- Home, Features, Run it, Support, Privacy and the guide are also in Italian, under `/it/`.
- The guide is copied from the app in both languages (`npm run guide:sync`).
- The words move from the pages to `src/i18n/`, the same shape per language, checked by `npm run check`.
- The footer names the other language.

Out of scope: Learn, the blog, Install, the API reference and the pages for agents stay in English.

## Impact

- No dependency, no script. About 8 MB of pictures in the repository; a page loads only its own language's.
