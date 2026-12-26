## ADDED Requirements

### Requirement: Contact
The site SHALL have a contact page at `/contact/`, linked in the footer of every page beside the project's email address, which is text and a link in both places. The page SHALL have the issue tracker and how to report a security problem. It SHALL say who makes Read, and that Read publishes no articles of its own: they come from the sources each person follows, on their own server. It SHALL carry no personal details of a maintainer. The address SHALL read without JavaScript, at phone width too.

#### Scenario: A store reviewer
- **WHEN** a reviewer at 360 px, without JavaScript, opens the guide from the app and chooses "Contact" in the footer
- **THEN** they read info@open-todo.app, and where the articles in the app come from

## MODIFIED Requirements

### Requirement: In Italian too
The home page, Features, Run it, Support, Contact, Privacy and the guide SHALL also be in Italian under `/it/`, with the app's own Italian words, and with the app in Italian where there is a picture of it; a picture in English SHALL say so in its text for screen readers. Learn, the API reference, Install and the pages for agents are in English: a link to them from an Italian page SHALL carry `hreflang="en"`. Every page SHALL name the other language in the footer, linking the same page, or the home page where the page has one language, and SHALL carry `hreflang` alternates when it has two. No visitor SHALL be sent to a language by their browser's settings. The switch SHALL work at phone width without JavaScript.

#### Scenario: A visitor who reads Italian
- **WHEN** a visitor on `/docs/guide/routes/` at 360 px, without JavaScript, chooses "Italiano" in the footer
- **THEN** they land on `/it/docs/guide/routes/`, in Italian, and "English" leads back

#### Scenario: A page in English only
- **WHEN** a visitor on `/learn/` chooses "Italiano"
- **THEN** they land on `/it/`
