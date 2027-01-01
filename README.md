<h1 align="center">
  <img src="public/favicon.svg" width="72" alt="">
  <br>OpenTodo Read website
</h1>

<p align="center">The website of <a href="https://github.com/OpenTodoApp/OpenTodoRead">OpenTodo Read</a>, the reader of the <a href="https://open-todo.app">OpenTodo</a> ecosystem.<br>
Live at <a href="https://read.open-todo.app">read.open-todo.app</a>; the demo runs at <a href="https://demo-read.open-todo.app">demo-read.open-todo.app</a>.</p>

It is built with [Astro](https://astro.build) to static files and served by nginx, like
[OpenTodo's website](https://github.com/OpenTodoApp/OpenTodoWebsite), whose look, layout and rules it follows. What the
site must do is in `openspec/specs/read-website/spec.md`.

## Run locally

Needs Node 22.

```bash
npm ci
npm run dev        # http://localhost:4321
npm run build      # dist/
npm run serve      # serves dist/ like nginx, with its Content-Security-Policy, on http://127.0.0.1:4321
```

## Checks

| Command | What it fails on |
| --- | --- |
| `npm run check` | TypeScript and Astro errors. |
| `npm test` | The picture cache: a broken or missing archive that would reach the build. |
| `npm run check:dist` | After a build: a page without a title, description, canonical link, social image or exactly one `<h1>`; an image without `alt`; a broken internal link or anchor; a script from another origin than the site and its self-hosted Umami; an emoji used as an icon. |
| `npm run test:browser` | After a build: serious or critical axe violations in light and dark at 360 and 1280 px, horizontal scroll, a console error (anything the CSP refuses), a menu that does not open without JavaScript. |

GitHub Actions runs them, OpenSpec validation, `npm audit` and a build and vulnerability scan of the image on every pull request and on main.

## Where things are

- `src/lib/site.ts`: every address, and the apps of the ecosystem.
- `src/components/EcosystemBar.astro`: the line above the header that names the ecosystem on every page; `Mark.astro`: the
  ecosystem's marks, inline so they follow light and dark.
- `src/styles/tokens.css`: OpenTodo's design tokens, as Read's app carries them. `site.css`: OpenTodo website's styles,
  then Read's own.
- `src/assets/shots/`: screenshots of the real app, `<name>-light.png` and `<name>-dark.png` (2x). `Shot.astro` shows
  the one that matches the visitor's colour scheme, as AVIF and WebP.
- `scripts/shots.mjs`: screenshots of this site for a pull request (`shots/`, 390 and 1280 px, light and dark).
  `scripts/og.mjs`: draws `public/og.png`, the link preview.
- The blog is on OpenTodo's website, one for all the apps: a post about Read goes there, in the category `read`
  (`src/content/blog/` of OpenTodoWebsite). `nginx.conf` sends the old addresses there.
- `src/data/openapi.json`: Read's OpenAPI description, from which `/docs/api/` is built (`src/lib/openapi.ts`, ported from
  OpenTodo's website). Refresh it from a release with `npm run api:sync -- v0.7.0`.
- `src/content/guide/`: the app's guide (`docs/guide` in its repository) in English and Italian, shown at `/docs/guide/` and `/it/docs/guide/`, where the app's question
  marks link. Never edit it here: refresh it from a release with `npm run guide:sync -- v0.7.0`.
- `src/i18n/`: the words of the site in English and Italian, the same shape, and the features' in Italian
  (`features.it.ts`); the pages that use them are in `src/views/`, shown by `src/pages/` and `src/pages/it/`. Change both
  languages together. Learn, the API reference and the pages for agents are in English only.
- `src/lib/features.ts`: every feature on `/features/`, with its screen and its API routes, MCP tools and `otr` commands.
- `src/content/learn/<case>.md`: one real case each for `/learn/`, in steps with a picture. Its pictures are
  `src/assets/shots/learn-*`, its video, when there is one, `public/media/learn/<case>/` (`src/lib/media.ts` says which
  files). `/learn/` opens with the tour, `a-tour-of-read`.
- `src/pages/support/`: how to help; the buttons (`CoffeeButton`, `SponsorButton`, `DiscordButton`) are drawn by the
  site, as on OpenTodo's website.

### New screenshots of the app

The pictures of Home, Features (`phone-*`, `wide-*`) and Learn (`learn-*`) are taken by a script, from sources made up in `scripts/learn/sample.mjs`. Their addresses
(`*.example`) go in `/etc/hosts` once: the top of `scripts/learn/shoot.mjs` has the lines. Take them with a released app.

```bash
OTR_BIN=/path/to/opentodoread node scripts/learn/shoot.mjs          # all of them, in about five minutes
SHOT_LANG=it OTR_BIN=/path/to/opentodoread node scripts/learn/shoot.mjs  # those of Home and Features in Italian, <name>-it-…
OTR_BIN=/path/to/opentodoread SERVE=1 node scripts/learn/shoot.mjs  # or only the app, ready to look at or to film
```

## Deploy with Coolify

1. **+ New → Public Repository** with `https://github.com/OpenTodoApp/OpenTodoReadWebsite`, branch `main`.
2. Build pack **Dockerfile**, base directory `/`, port `80`. No variables.
3. Domain `https://read.open-todo.app` (a DNS `A` or `CNAME` record pointing at the Coolify server, as for
   `demo-read`).
4. Turn on **Auto Deploy**, so every merge to `main` goes live.

The build starts from the pictures the last build of `main` optimised, which the checks put on the release `image-cache`
(`scripts/image-cache.mjs`), and encodes only new ones. Without them it encodes all, about 15 minutes.

## Licence

The site's code is [MIT](LICENSE). The Inter font is under the [OFL](public/fonts/OFL-Inter.txt). The icons are
[Lucide](src/lib/LICENSE-lucide.txt) (ISC). OpenTodo Read itself is AGPL-3.0.
