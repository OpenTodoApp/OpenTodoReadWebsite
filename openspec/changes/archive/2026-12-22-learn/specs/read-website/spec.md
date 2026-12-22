## ADDED Requirements

### Requirement: Learn
The site SHALL have a Learn section at `/learn/`: real cases, each told from what a reader would say, in steps with a real picture of the app each, then what is good to know and the features it used with their `otr` commands. A case SHALL be one file in `src/content/learn/`. Its pictures SHALL come from the running app with the made-up sources of `scripts/learn/sample.mjs`, and `scripts/learn/shoot.mjs` SHALL take them again. A case MAY be published before its video exists. At phone width a picture SHALL show the part that matters, large enough to read, and every page SHALL read without JavaScript.

#### Scenario: A case on a phone
- **WHEN** a visitor opens `/learn/a-morning-in-five/` at 360 px wide without JavaScript
- **THEN** they read the need, the steps with their pictures in the visitor's colour scheme, and a link to the next case, without horizontal scroll

#### Scenario: A case without a video yet
- **WHEN** a case has no files in `public/media/learn/<case>/`
- **THEN** its page shows the steps, and nothing says that a video is missing

### Requirement: Promo videos
A case of Learn, and a blog post with `video` in its front matter, MAY show a promo video of the real app. It SHALL be served by the site from `public/media/learn/<slug>/` (MP4, optionally WebM, at most 6 MB each, a poster, English captions and a `<slug>.media.json` with its duration and transcript), without sound, with controls, never playing or loading before the visitor asks, and with its transcript under it.

#### Scenario: A visitor who does not play it
- **WHEN** a visitor opens a page with a video and does not press play
- **THEN** they see the poster and can open the transcript, and the video is not downloaded

#### Scenario: A video that breaks the rules
- **WHEN** a video has no captions, is larger than 6 MB, plays on its own or is missing
- **THEN** `npm run check:dist` fails and names the page

## MODIFIED Requirements

### Requirement: Pages of the site
The site SHALL have a home page (`/`), Features (`/features/`), Learn (`/learn/`), Docs (`/docs/`), Run it (`/run/`), For agents (`/agents/`), Blog (`/blog/`), Ecosystem (`/ecosystem/`), Support (`/support/`) and a 404 page. The header SHALL link them and Try the demo (`https://demo-read.open-todo.app`), the only primary button in it. Below 768 px the links SHALL sit in a menu that opens without JavaScript.

#### Scenario: The menu without JavaScript
- **WHEN** a visitor at 360 px with JavaScript off opens the menu
- **THEN** the links to every page are shown

