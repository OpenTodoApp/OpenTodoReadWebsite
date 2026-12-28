## ADDED Requirements

### Requirement: Impressum
The site SHALL have an Impressum (legal notice) at `/impressum/` with the name, postal address and email address of who is responsible for it, as the maintainer gave them, from one place in the site constants. Every page SHALL link it as "Impressum" in the last line of the footer, visible at phone width without opening a menu. The email address SHALL be text and a link. The page SHALL read at 360 px wide and without JavaScript. It SHALL be in English and Italian.

#### Scenario: Looking for who runs the site
- **WHEN** a visitor at 360 px, without JavaScript, chooses "Impressum" in the footer of any page
- **THEN** they read the name, the postal address and info@open-todo.app

## MODIFIED Requirements

### Requirement: In Italian too
The home page, Features, Run it, Support, Contact, Privacy, the Impressum and the guide SHALL also be in Italian under `/it/`, with the app's own Italian words, and with the app in Italian where there is a picture of it; a picture in English SHALL say so in its text for screen readers. Learn, the API reference, Install and the pages for agents are in English: a link to them from an Italian page SHALL carry `hreflang="en"`. Every page SHALL name the other language in the footer, linking the same page, or the home page where the page has one language, and SHALL carry `hreflang` alternates when it has two. No visitor SHALL be sent to a language by their browser's settings. The switch SHALL work at phone width without JavaScript.

#### Scenario: A visitor who reads Italian
- **WHEN** a visitor on `/docs/guide/listen/` at 360 px, without JavaScript, chooses "Italiano" in the footer
- **THEN** they land on `/it/docs/guide/listen/`, in Italian, and "English" leads back

#### Scenario: A page in English only
- **WHEN** a visitor on `/learn/` chooses "Italiano"
- **THEN** they land on `/it/`
