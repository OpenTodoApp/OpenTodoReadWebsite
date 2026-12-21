# read-website Specification

## Purpose
The public website of OpenTodo Read at read.open-todo.app: what Read does, how to run it, how agents use it, and that it is an app of the OpenTodo ecosystem.

## Requirements

### Requirement: Read is visibly part of the OpenTodo ecosystem
Every page SHALL open with the ecosystem bar, above the header: the marks and names of OpenTodo, Family and Read, Read marked as the current one, each linking to its own website, and a link to the family page. The header SHALL name the app "OpenTodo Read". The home page hero SHALL carry a link "An app of the OpenTodo ecosystem" with OpenTodo's mark, and a section with the three apps. The site SHALL use OpenTodo's design tokens, its Inter font and its icon set, so it looks like OpenTodo's website.

#### Scenario: A visitor on a phone
- **WHEN** a visitor opens any page at 360 px wide without JavaScript
- **THEN** the ecosystem bar shows the three apps with their marks in one line, Read marked as current, and each links to its site

#### Scenario: From Read to OpenTodo
- **WHEN** a visitor wants to know what OpenTodo is
- **THEN** the ecosystem bar, the home page's ecosystem section, the ecosystem page and the footer each link to open-todo.app

### Requirement: The idea before the screens
The home page SHALL show what makes Read different from a feed reader before any screenshot: under the hero, one picture of the flow (what you follow streams in, five are chosen each with its reason, what matters is kept in the memory), and a section "Not another feed reader" that sets what a feed reader does against what Read does. The picture SHALL be plain HTML and CSS, stand still for visitors who prefer less motion, and stack vertically below 960 px.

#### Scenario: A visitor who prefers less motion
- **WHEN** a visitor with reduced motion opens the home page
- **THEN** the stream of articles stands still and the five are shown at once

### Requirement: The philosophy
The home page SHALL say the idea behind Read in its own section, right after the screens of the hero: fewer articles chosen well, a day that ends, you correct and it chooses, what matters stays; with your rules, your server and an optional AI. It SHALL read the same in light and dark (a dark band in both).

#### Scenario: Reading the idea
- **WHEN** a visitor scrolls past the hero
- **THEN** the next section names the four ideas before any list of features

### Requirement: Read and OpenTodo
The home page SHALL show how Read works with OpenTodo: what goes, in what shape, where it lands, and that done on one side is done on the other. Until the app's main branch has it, the section and the Ecosystem page SHALL say "Coming soon" (`OPENTODO_LINK_SHIPPED` in `src/lib/site.ts`).

#### Scenario: Not built yet
- **WHEN** the link with OpenTodo is not on the app's main branch
- **THEN** every mention of it says "Coming soon"

### Requirement: Pages of the site
The site SHALL have a home page (`/`), Features (`/features/`), Docs (`/docs/`), Run it (`/run/`), For agents (`/agents/`), Blog (`/blog/`), Ecosystem (`/ecosystem/`), Support (`/support/`) and a 404 page. The header SHALL link them and Try the demo (`https://demo-read.open-todo.app`), the only primary button in it. Below 768 px the links SHALL sit in a menu that opens without JavaScript.

#### Scenario: The menu without JavaScript
- **WHEN** a visitor at 360 px with JavaScript off opens the menu
- **THEN** the links to every page are shown

### Requirement: Features
The Features page SHALL list every feature on the app's main branch, grouped, each with a real screen of the app in light and dark and how to reach it besides the app: its REST routes, MCP tools and `otr` commands (`src/lib/features.ts`). A feature kept to people on purpose (AI setup, tokens) SHALL say so instead.

#### Scenario: A new feature in the app
- **WHEN** a feature reaches the app's main branch
- **THEN** it is added to the Features page with its screen, its API, MCP and CLI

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

### Requirement: API reference
The Docs SHALL include an API reference at `/docs/api/`, as OpenTodo's website does: built from the app's OpenAPI description (`src/data/openapi.json`, copied from the app's main branch by `npm run api:sync`), one page per group with every route, its authentication, parameters, request and response fields, and a page of shared schemas. Routes named on the Features page SHALL link to their entry.

#### Scenario: A route on the Features page
- **WHEN** a visitor follows `GET /api/v1/today` on the Features page
- **THEN** it opens that route on the Your five page of the API reference

### Requirement: Blog
The site SHALL have a blog like OpenTodo's website: one folder per post in `src/content/blog/<slug>/index.md`, a list at `/blog/` (newest first, drafts and future posts hidden) and an RSS feed at `/blog/feed.xml`, linked from every page.

#### Scenario: A new post
- **WHEN** a post is merged with `publishedAt` no later than the build day
- **THEN** it is listed on `/blog/`, has its own page and is in the feed

### Requirement: Support
The site SHALL have a Support page and, in the footer of every page, the ecosystem's community links (Buy me a coffee, GitHub Sponsors, Merch, Discord, X, RSS), drawn by the site with nothing loaded from those services. Support goes to the whole OpenTodo ecosystem; the maintainer's promises and costs SHALL be linked on OpenTodo's support page, not restated.

#### Scenario: Help without money
- **WHEN** a visitor reads the Support page
- **THEN** it shows ways to help besides money: a star, telling a friend, reporting a bug, a pull request, Discord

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
The repository SHALL build to one nginx image from its `Dockerfile`, listening on port 80, needing no variables, with the security headers of `nginx.conf`. Coolify SHALL deploy it at https://read.open-todo.app.

#### Scenario: A new deploy
- **WHEN** a change is merged to main
- **THEN** Coolify builds the Dockerfile and serves the new pages at read.open-todo.app
