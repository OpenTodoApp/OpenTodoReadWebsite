# read-website Specification

## Purpose
The public website of OpenTodo Read at read.open-todo.app: what Read does, how to run it, how agents use it, and that it is an app of the OpenTodo ecosystem.

## Requirements

### Requirement: Read is visibly part of the OpenTodo ecosystem
Every page SHALL open with the ecosystem bar, above the header: the marks and names of OpenTodo, Family and Read, Read marked as the current one, each linking to its own website, and a link to the ecosystem page of OpenTodo's website (`https://open-todo.app/ecosystem/`), the one page that says how the three fit together; the site's former page (`/ecosystem/`) SHALL redirect there. The header SHALL name the app "OpenTodo Read". The home page hero SHALL carry a link "An app of the OpenTodo ecosystem" with OpenTodo's mark, to that same page. The site SHALL use OpenTodo's design tokens, its Inter font and its icon set, so it looks like OpenTodo's website.

#### Scenario: A visitor on a phone
- **WHEN** a visitor opens any page at 360 px wide without JavaScript
- **THEN** the ecosystem bar shows the three apps with their marks in one line, Read marked as current, and each links to its site

#### Scenario: From Read to OpenTodo
- **WHEN** a visitor wants to know what OpenTodo is
- **THEN** the ecosystem bar and the footer link to open-todo.app, and the home page's opening links to its ecosystem page

#### Scenario: An old link to the ecosystem page
- **WHEN** a visitor opens `/ecosystem/` or `/family/`
- **THEN** they are redirected to `https://open-todo.app/ecosystem/`

### Requirement: A light home
The home page SHALL stay light (pixari, 2026-12-21: the site was too dense): the opening (what Read is: a long-term memory for what you follow, with an AI that reads first) with the app on a computer and a phone in front of it, three screens of the app with one title and one sentence each (the AI reads first, you keep what matters, ask what you know), the promises, and the way in, with links to Features, For agents and Install. Detail SHALL live on those pages, not on the home.

#### Scenario: A first visit
- **WHEN** a visitor opens the home page
- **THEN** they see what Read is, three screens and how to try it, without long lists or tables

### Requirement: Read and OpenTodo
The Features page SHALL show how Read works with OpenTodo: what goes, in what shape, and that done on one side is done on the other.

#### Scenario: Sending to OpenTodo
- **WHEN** a visitor opens `/features/#opentodo`
- **THEN** they read what Read sends to OpenTodo and that done on one side is done on the other

### Requirement: Pages of the site
The site SHALL have a home page (`/`), Features (`/features/`), Learn (`/learn/`), Docs (`/docs/`), Run it (`/run/`), For agents (`/agents/`), Support (`/support/`) and a 404 page. The header SHALL link them and the ecosystem's blog on OpenTodo's website (`https://open-todo.app/blog/`), Support last, and Try the demo (`https://demo-read.open-todo.app`), the only primary button in it. Below 768 px the links SHALL sit in a menu that opens without JavaScript.

#### Scenario: The menu without JavaScript
- **WHEN** a visitor at 360 px with JavaScript off opens the menu
- **THEN** the links to every page are shown

### Requirement: Features
The Features page SHALL list every feature on the app's main branch, grouped, a card each as on OpenTodo Family's website, with a real screen of the app in light and dark or an icon. A card's title SHALL lead to the page that explains the feature, and the card SHALL open, without JavaScript, how to reach it besides the app: its REST routes, MCP tools and `otr` commands (`src/lib/features.ts`). A feature kept to people on purpose (AI setup, tokens) SHALL say so instead.

#### Scenario: A new feature in the app
- **WHEN** a feature reaches the app's main branch
- **THEN** it is added to the Features page with its screen or icon, its guide, its API, MCP and CLI

### Requirement: Learn
The site SHALL have a Learn section at `/learn/`: real cases, each told from what a reader would say, in steps with a real picture of the app each, then what is good to know and the features it used with their `otr` commands. A case SHALL be one file in `src/content/learn/`. Its pictures SHALL come from the running app with the made-up sources of `scripts/learn/sample.mjs`, and `scripts/learn/shoot.mjs` SHALL take them again. A case MAY be published before its video exists. At phone width a picture SHALL show the part that matters, large enough to read, and every page SHALL read without JavaScript.

#### Scenario: A case on a phone
- **WHEN** a visitor opens `/learn/a-morning-in-five/` at 360 px wide without JavaScript
- **THEN** they read the need, the steps with their pictures in the visitor's colour scheme, and a link to the next case, without horizontal scroll

#### Scenario: A case without a video yet
- **WHEN** a case has no files in `public/media/learn/<case>/`
- **THEN** its page shows the steps, and nothing says that a video is missing

### Requirement: Promo videos
The Learn page SHALL open with a tour of the app's features on video. A case of Learn MAY show a promo video of the real app. It SHALL be served by the site from `public/media/learn/<slug>/` (MP4, optionally WebM, at most 6 MB each, a poster, English captions and a `<slug>.media.json` with its duration and transcript), without sound, with controls, never playing or loading before the visitor asks, and with its transcript under it.

#### Scenario: A visitor who does not play it
- **WHEN** a visitor opens a page with a video and does not press play
- **THEN** they see the poster and can open the transcript, and the video is not downloaded

#### Scenario: A video that breaks the rules
- **WHEN** a video has no captions, is larger than 6 MB, plays on its own or is missing
- **THEN** `npm run check:dist` fails and names the page

### Requirement: Your assistant instead of an AI key
The Docs SHALL explain how to use Read without an AI key by connecting an assistant the person already pays for over MCP: what it costs and where articles go, how to make a token, how to connect Claude Desktop, Claude Code and other clients, and example requests with the tools they use. The page SHALL be linked from For agents and from the AI feature.

#### Scenario: No key
- **WHEN** a visitor has no AI key and reads the page
- **THEN** they can connect Claude Desktop with a token and ask for their five

### Requirement: Install
The site SHALL have an install page at `/run/install/`, like OpenTodo's: from the app's `docs/install.md`, a choice by what the visitor has, then one card per platform with its steps and the files it names in `deploy/`. A platform whose app is not in its store yet SHALL say so and never be described as listed. The page SHALL say which version these ways need, and SHALL be published only once that version is released. Run it SHALL link to it.

#### Scenario: A home server
- **WHEN** a visitor with Unraid opens the page
- **THEN** they find Unraid under "A home server", with the commands and where the setup code is

### Requirement: Read in Claude
The Docs SHALL have a page on Read in Claude, from the app's `docs/claude.md`: installing the Claude Code plugin, its commands, and the MCP and CLI skills for any agent. Features, For agents and the "No AI key" guide SHALL link to it. It SHALL be published only once the plugin is on the app's main branch.

#### Scenario: Installing the plugin
- **WHEN** a visitor with Claude Code reads the page
- **THEN** it gives the two commands to add the marketplace and install the plugin, and what the plugin asks for

### Requirement: The guide
The Docs SHALL have the app's guide at `/docs/guide/`, in English, and at `/it/docs/guide/` in Italian: one page for each of its pages at `/docs/guide/<page>/`, copied from `docs/guide` on the app's main branch by `npm run guide:sync` and never edited here. The app's question marks link to these addresses, so a page SHALL keep its address, and one that goes SHALL lead to the page that took its place. Between the sections of a page there MAY be pictures of the app, and at its end the cases of Learn that go on from there (`src/lib/guide-shots.ts`): Podcasts and Library SHALL have them.

#### Scenario: From the app
- **WHEN** a person reading about podcasts in the app chooses to open the page on the website
- **THEN** `/docs/guide/listen/` shows the same text, and its links lead to the other pages of the guide

#### Scenario: A page that is gone
- **WHEN** an app before 0.10.0 opens `/docs/guide/routes/`
- **THEN** it leads to `/docs/guide/collections/`, which says what became of the routes

### Requirement: API reference
The Docs SHALL include an API reference at `/docs/api/`, as OpenTodo's website does: built from the app's OpenAPI description (`src/data/openapi.json`, copied from the app's main branch by `npm run api:sync`), one page per group with every route, its authentication, parameters, request and response fields, and a page of shared schemas. Routes named on the Features page SHALL link to their entry.

#### Scenario: A route on the Features page
- **WHEN** a visitor follows `GET /api/v1/today` on the Features page
- **THEN** it opens that route on the Your five page of the API reference

### Requirement: Blog
The site SHALL have no blog of its own: the three apps share the one on OpenTodo's website. Every page SHALL link it from the header and the footer (`https://open-todo.app/blog/`), with its feed among the footer's community links, and from an Italian page the link SHALL carry `hreflang="en"`. Every address of Read's former blog SHALL redirect permanently: a post to the same post there, the feed to that blog's feed, anything else under `/blog/` to its OpenTodo Read category.

#### Scenario: An old link to a post
- **WHEN** someone follows `https://read.open-todo.app/blog/an-early-look/`
- **THEN** they land on `https://open-todo.app/blog/opentodo-read-early-look/`

#### Scenario: The blog from the header
- **WHEN** a visitor at 360 px with JavaScript off opens the menu and chooses Blog
- **THEN** they land on `https://open-todo.app/blog/`

### Requirement: Support
The site SHALL have a Support page and, in the footer of every page, the ecosystem's community links (Buy me a coffee, GitHub Sponsors, Merch, Discord, X, RSS), drawn by the site with nothing loaded from those services. Support goes to the whole OpenTodo ecosystem; the maintainer's promises and costs SHALL be linked on OpenTodo's support page, not restated. The page SHALL have the shape of OpenTodo Family's: each way to give money (Buy me a coffee, GitHub Sponsors) as one button, in the hero, beside the maintainer's note, and the ways to help without a donation below.

#### Scenario: Help without money
- **WHEN** a visitor reads the Support page
- **THEN** it shows ways to help besides money: a star, telling a friend, reporting a bug, a pull request, Discord, the shop

#### Scenario: Asked once
- **WHEN** a visitor reads the Support page from top to bottom
- **THEN** the coffee and GitHub Sponsors buttons appear once

### Requirement: Contact
The site SHALL have a contact page at `/contact/`, linked in the footer of every page beside the project's email address, which is text and a link in both places. The page SHALL have the issue tracker and how to report a security problem. It SHALL say who makes Read, and that Read publishes no articles of its own: they come from the sources each person follows, on their own server. It SHALL carry no personal details of a maintainer. The address SHALL read without JavaScript, at phone width too.

#### Scenario: A store reviewer
- **WHEN** a reviewer at 360 px, without JavaScript, opens the guide from the app and chooses "Contact" in the footer
- **THEN** they read info@open-todo.app, and where the articles in the app come from

### Requirement: Honest about the app
Every statement about what Read does SHALL match the app's main branch (its README, docs and code). Work not built yet SHALL say "Planned" or "Coming soon". Screenshots SHALL be taken from the running app with sample feeds, in light and dark, and the page SHALL show the one that matches the visitor's colour scheme.

#### Scenario: Dark mode
- **WHEN** a visitor's system is in dark mode
- **THEN** the screenshots of the app are the dark ones

### Requirement: Fast, private and accessible
Pages SHALL be static, load no script, font or image from another origin except the self-hosted Umami at analytics.pixari.dev (no cookies, fragments not sent), and set no cookies. Every page SHALL have one `<h1>`, a title, a description, a canonical link and a social image, and SHALL pass axe (WCAG 2.2 AA, no serious or critical violation) in light and dark at 360 and 1280 px without horizontal scroll.

#### Scenario: Checks on a pull request
- **WHEN** a pull request changes the site
- **THEN** CI builds it, runs `astro check`, `npm run check:dist` and the browser checks, and fails on any of the above

### Requirement: Deployed with Coolify
The repository SHALL build to one nginx image from its `Dockerfile`, listening on port 80, needing no variables, with the security headers of `nginx.conf`. Coolify SHALL deploy it at https://read.open-todo.app. The build SHALL start from the pictures the last build of main optimised, published by the checks, and SHALL encode only the ones it lacks; when they cannot be fetched it SHALL encode every picture and still succeed.

#### Scenario: A new deploy
- **WHEN** a change is merged to main
- **THEN** Coolify builds the Dockerfile and serves the new pages at read.open-todo.app

#### Scenario: A change without new pictures
- **WHEN** a change to the words is built
- **THEN** no picture is encoded again

### Requirement: The same events on the three websites
With the analytics on, the site SHALL count, besides page views, only these events, named as on open-todo.app: `cta-demo` (which app), `app-switch` (to which app's website), `cta-github` (the path), `cta-coffee`, and `install-copy` when text in a command block is copied. No event SHALL hold what a visitor types or copies. The privacy page SHALL say what is counted.

#### Scenario: From one app to another
- **WHEN** a visitor follows a link to the website of another app of the ecosystem
- **THEN** `app-switch` is counted with that app, and the link opens as it would without the analytics

### Requirement: In Italian too
The home page, Features, Run it, Support, Contact, Privacy, the Impressum and the guide SHALL also be in Italian under `/it/`, with the app's own Italian words, and with the app in Italian where there is a picture of it; a picture in English SHALL say so in its text for screen readers. Learn, the API reference, Install and the pages for agents are in English: a link to them from an Italian page SHALL carry `hreflang="en"`. Every page SHALL name the other language in the footer, linking the same page, or the home page where the page has one language, and SHALL carry `hreflang` alternates when it has two. No visitor SHALL be sent to a language by their browser's settings. The switch SHALL work at phone width without JavaScript.

#### Scenario: A visitor who reads Italian
- **WHEN** a visitor on `/docs/guide/listen/` at 360 px, without JavaScript, chooses "Italiano" in the footer
- **THEN** they land on `/it/docs/guide/listen/`, in Italian, and "English" leads back

#### Scenario: A page in English only
- **WHEN** a visitor on `/learn/` chooses "Italiano"
- **THEN** they land on `/it/`

### Requirement: Hosted for you
Run it SHALL show, before the steps, the visitor's own server beside each company that hosts Read, own server first, with the same facts for each: price, server, setup, updates and backups, and a way to start. A host's facts SHALL come from its own page, with the date they were read kept in `src/lib/hosting.ts`, and a host SHALL be added only on the maintainer's word. A referral link SHALL say that it is one beside it, here and on the install page. The section SHALL read without JavaScript, with the options one under the other at phone width.

#### Scenario: A visitor without a server
- **WHEN** a visitor at 360 px with JavaScript off opens `/run/`
- **THEN** they find InstaPods under their own server, with its price, its backups, a button to its page for Read, and that the link is a referral

#### Scenario: A visitor with a server
- **WHEN** a visitor presses the button of their own server
- **THEN** they are at the Docker command, on the same page

### Requirement: Impressum
The site SHALL have an Impressum (legal notice) at `/impressum/` with the name, postal address and email address of who is responsible for it, as the maintainer gave them, from one place in the site constants. Every page SHALL link it as "Impressum" in the last line of the footer, visible at phone width without opening a menu. The email address SHALL be text and a link. The privacy policy SHALL name the same person, address and email, from the same constants, as responsible for the data of the site and the public demo, and link the Impressum. The page SHALL read at 360 px wide and without JavaScript. It SHALL be in English and Italian.

#### Scenario: Looking for who runs the site
- **WHEN** a visitor at 360 px, without JavaScript, chooses "Impressum" in the footer of any page
- **THEN** they read the name, the postal address and info@open-todo.app

#### Scenario: Who is responsible for the data
- **WHEN** a visitor at 360 px, without JavaScript, opens the privacy policy
- **THEN** it says who is responsible, with the postal address and info@open-todo.app, and links the Impressum
