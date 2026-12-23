## ADDED Requirements

### Requirement: In Italian too
The home page, Features, Run it, Support, Privacy and the guide SHALL also be in Italian under `/it/`, with the app's own Italian words, and with the app in Italian where there is a picture of it; a picture in English SHALL say so in its text for screen readers. Learn, the blog, the API reference, Install and the pages for agents are in English: a link to them from an Italian page SHALL carry `hreflang="en"`. Every page SHALL name the other language in the footer, linking the same page, or the home page where the page has one language, and SHALL carry `hreflang` alternates when it has two. No visitor SHALL be sent to a language by their browser's settings. The switch SHALL work at phone width without JavaScript.

#### Scenario: A visitor who reads Italian
- **WHEN** a visitor on `/docs/guide/routes/` at 360 px, without JavaScript, chooses "Italiano" in the footer
- **THEN** they land on `/it/docs/guide/routes/`, in Italian, and "English" leads back

#### Scenario: A page in English only
- **WHEN** a visitor on `/learn/` chooses "Italiano"
- **THEN** they land on `/it/`

## MODIFIED Requirements

### Requirement: The guide
The Docs SHALL have the app's guide at `/docs/guide/`, in English, and at `/it/docs/guide/` in Italian: one page for each of its pages at `/docs/guide/<page>/`, copied from `docs/guide` on the app's main branch by `npm run guide:sync` and never edited here. The app's question marks link to these addresses, so a page SHALL keep its address.

#### Scenario: From the app
- **WHEN** a person reading about routes in the app chooses to open the page on the website
- **THEN** `/docs/guide/routes/` shows the same text, and its links lead to the other pages of the guide
