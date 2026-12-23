## MODIFIED Requirements

### Requirement: Pages of the site
The site SHALL have a home page (`/`), Features (`/features/`), Learn (`/learn/`), Docs (`/docs/`), Run it (`/run/`), For agents (`/agents/`), Support (`/support/`) and a 404 page. The header SHALL link them and the ecosystem's blog on OpenTodo's website (`https://open-todo.app/blog/`), Support last, and Try the demo (`https://demo-read.open-todo.app`), the only primary button in it. Below 768 px the links SHALL sit in a menu that opens without JavaScript.

#### Scenario: The menu without JavaScript
- **WHEN** a visitor at 360 px with JavaScript off opens the menu
- **THEN** the links to every page are shown

### Requirement: Promo videos
The Learn page SHALL open with a tour of the app's features on video. A case of Learn MAY show a promo video of the real app. It SHALL be served by the site from `public/media/learn/<slug>/` (MP4, optionally WebM, at most 6 MB each, a poster, English captions and a `<slug>.media.json` with its duration and transcript), without sound, with controls, never playing or loading before the visitor asks, and with its transcript under it.

#### Scenario: A visitor who does not play it
- **WHEN** a visitor opens a page with a video and does not press play
- **THEN** they see the poster and can open the transcript, and the video is not downloaded

#### Scenario: A video that breaks the rules
- **WHEN** a video has no captions, is larger than 6 MB, plays on its own or is missing
- **THEN** `npm run check:dist` fails and names the page

### Requirement: Blog
The site SHALL have no blog of its own: the three apps share the one on OpenTodo's website. Every page SHALL link it from the header and the footer (`https://open-todo.app/blog/`), with its feed among the footer's community links, and from an Italian page the link SHALL carry `hreflang="en"`. Every address of Read's former blog SHALL redirect permanently: a post to the same post there, the feed to that blog's feed, anything else under `/blog/` to its OpenTodo Read category.

#### Scenario: An old link to a post
- **WHEN** someone follows `https://read.open-todo.app/blog/an-early-look/`
- **THEN** they land on `https://open-todo.app/blog/opentodo-read-early-look/`

#### Scenario: The blog from the header
- **WHEN** a visitor at 360 px with JavaScript off opens the menu and chooses Blog
- **THEN** they land on `https://open-todo.app/blog/`

### Requirement: In Italian too
The home page, Features, Run it, Support, Privacy and the guide SHALL also be in Italian under `/it/`, with the app's own Italian words, and with the app in Italian where there is a picture of it; a picture in English SHALL say so in its text for screen readers. Learn, the API reference, Install and the pages for agents are in English: a link to them from an Italian page SHALL carry `hreflang="en"`. Every page SHALL name the other language in the footer, linking the same page, or the home page where the page has one language, and SHALL carry `hreflang` alternates when it has two. No visitor SHALL be sent to a language by their browser's settings. The switch SHALL work at phone width without JavaScript.

#### Scenario: A visitor who reads Italian
- **WHEN** a visitor on `/docs/guide/routes/` at 360 px, without JavaScript, chooses "Italiano" in the footer
- **THEN** they land on `/it/docs/guide/routes/`, in Italian, and "English" leads back

#### Scenario: A page in English only
- **WHEN** a visitor on `/learn/` chooses "Italiano"
- **THEN** they land on `/it/`
