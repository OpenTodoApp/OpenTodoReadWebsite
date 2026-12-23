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
| `npm run check:dist` | After a build: a page without a title, description, canonical link, social image or exactly one `<h1>`; an image without `alt`; a broken internal link or anchor; a script from another origin than the site and its self-hosted Umami; an emoji used as an icon. |
| `npm run test:browser` | After a build: serious or critical axe violations in light and dark at 360 and 1280 px, horizontal scroll, a console error (anything the CSP refuses), a menu that does not open without JavaScript. |

GitHub Actions runs them, OpenSpec validation and a build of the image on every pull request and on main.

## Where things are

- `src/lib/site.ts`: every address, and the three apps of the ecosystem.
- `src/components/EcosystemBar.astro`: the line above the header that names the ecosystem on every page; `Mark.astro`: the
  ecosystem's marks, inline so they follow light and dark.
- `src/styles/tokens.css`: OpenTodo's design tokens, as Read's app carries them. `site.css`: OpenTodo website's styles,
  then Read's own.
- `src/assets/shots/`: screenshots of the real app, `<name>-light.png` and `<name>-dark.png` (2x). `Shot.astro` shows
  the one that matches the visitor's colour scheme, as AVIF and WebP.
- `scripts/shots.mjs`: screenshots of this site for a pull request (`shots/`, 390 and 1280 px, light and dark).
  `scripts/og.mjs`: draws `public/og.png`, the link preview.
- `src/content/blog/<slug>/index.md`: one folder per blog post, images beside it; the folder name is the address. The
  front matter is in `src/content.config.ts` (title, summary, publishedAt, author, category, draft). A post shows once
  `publishedAt` is no later than the build day; the feed is `/blog/feed.xml`.
- `src/data/openapi.json`: Read's OpenAPI description, from which `/docs/api/` is built (`src/lib/openapi.ts`, ported from
  OpenTodo's website). Refresh it from the app's main branch with `npm run api:sync`.
- `src/content/guide/`: the app's guide (`docs/guide` in its repository) in English and Italian, shown at `/docs/guide/` and `/it/docs/guide/`, where the app's question
  marks link. Never edit it here: refresh it with `npm run guide:sync`.
- `src/i18n/`: the words of the site in English and Italian, the same shape, and the features' in Italian
  (`features.it.ts`); the pages that use them are in `src/views/`, shown by `src/pages/` and `src/pages/it/`. Change both
  languages together. Learn, the blog, the API reference and the pages for agents are in English only.
- `src/lib/features.ts`: every feature on `/features/`, with its screen and its API routes, MCP tools and `otr` commands.
- `src/content/learn/<case>.md`: one real case each for `/learn/`, in steps with a picture. Its pictures are
  `src/assets/shots/learn-*`, its video, when there is one, `public/media/learn/<case>/` (`src/lib/media.ts` says which
  files). `/learn/` opens with the tour, `a-tour-of-read`. A blog post shows one of the videos with `video: <case>` in its front matter.
- `src/pages/support/`: how to help; the buttons (`CoffeeButton`, `SponsorButton`, `DiscordButton`) are drawn by the
  site, as on OpenTodo's website.

### New screenshots of the app

Run the app (`make run` in OpenTodoRead) with sample feeds, in English (`locale: en-US`), at 1280 x 800 and 390 x 844
with `deviceScaleFactor: 2`, in light and dark. Use made-up sources, never real people. Replace the files in
`src/assets/shots/` with the same names.

The pictures of Learn are taken by a script, from sources made up in `scripts/learn/sample.mjs`. Their addresses
(`*.example`) go in `/etc/hosts` once: the top of `scripts/learn/shoot.mjs` has the line. Take them with a released app.

```bash
OTR_BIN=/path/to/opentodoread node scripts/learn/shoot.mjs          # all of them, in about a minute
SHOT_LANG=it OTR_BIN=/path/to/opentodoread node scripts/learn/shoot.mjs  # those of the Italian pages, <name>-it-…
OTR_BIN=/path/to/opentodoread SERVE=1 node scripts/learn/shoot.mjs  # or only the app, ready to look at or to film
```

## Deploy with Coolify

1. **+ New → Public Repository** with `https://github.com/OpenTodoApp/OpenTodoReadWebsite`, branch `main`.
2. Build pack **Dockerfile**, base directory `/`, port `80`. No variables.
3. Domain `https://read.open-todo.app` (a DNS `A` or `CNAME` record pointing at the Coolify server, as for
   `demo-read`).
4. Turn on **Auto Deploy**, so every merge to `main` goes live.

## Licence

The site's code is [MIT](LICENSE). The Inter font is under the [OFL](public/fonts/OFL-Inter.txt). The icons are
[Lucide](src/lib/LICENSE-lucide.txt) (ISC). OpenTodo Read itself is AGPL-3.0.
