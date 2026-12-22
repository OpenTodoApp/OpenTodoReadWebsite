## ADDED Requirements

### Requirement: The guide
The Docs SHALL have the app's guide at `/docs/guide/`, in English: one page for each of its pages at `/docs/guide/<page>/`, copied from `docs/guide` on the app's main branch by `npm run guide:sync` and never edited here. The app's question marks link to these addresses, so a page SHALL keep its address.

#### Scenario: From the app
- **WHEN** a person reading about routes in the app chooses to open the page on the website
- **THEN** `/docs/guide/routes/` shows the same text, and its links lead to the other pages of the guide
