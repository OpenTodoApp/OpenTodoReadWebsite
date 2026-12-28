## MODIFIED Requirements

### Requirement: The guide
The Docs SHALL have the app's guide at `/docs/guide/`, in English, and at `/it/docs/guide/` in Italian: one page for each of its pages at `/docs/guide/<page>/`, copied from `docs/guide` on the app's main branch by `npm run guide:sync` and never edited here. The app's question marks link to these addresses, so a page SHALL keep its address, and one that goes SHALL lead to the page that took its place. Between the sections of a page there MAY be pictures of the app, and at its end the cases of Learn that go on from there (`src/lib/guide-shots.ts`): Podcasts and Library SHALL have them.

#### Scenario: From the app
- **WHEN** a person reading about podcasts in the app chooses to open the page on the website
- **THEN** `/docs/guide/listen/` shows the same text, and its links lead to the other pages of the guide

#### Scenario: A page that is gone
- **WHEN** an app before 0.10.0 opens `/docs/guide/routes/`
- **THEN** it leads to `/docs/guide/collections/`, which says what became of the routes
