## Why

The Read apps are going to Google Play and the App Store, which both ask for a privacy policy's address. OpenTodo's
website has one at `/privacy`; Read's has none.

## What Changes

- `/privacy/`: what the Android and iPhone apps, the server, the demo and this website do with data, as OpenTodo's.
- A "Privacy" link in the footer of every page.

## Capabilities

### New Capabilities

### Modified Capabilities
- `read-website`: a privacy page.

## Impact

`src/pages/privacy.astro`, `src/components/SiteFooter.astro`, `scripts/shots.mjs`.
