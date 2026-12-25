## ADDED Requirements

### Requirement: Hosted for you
Run it SHALL show, before the steps, the visitor's own server beside each company that hosts Read, own server first, with the same facts for each: price, server, setup, updates and backups, and a way to start. A host's facts SHALL come from its own page, with the date they were read kept in `src/lib/hosting.ts`, and a host SHALL be added only on the maintainer's word. A referral link SHALL say that it is one beside it, here and on the install page. The section SHALL read without JavaScript, with the options one under the other at phone width.

#### Scenario: A visitor without a server
- **WHEN** a visitor at 360 px with JavaScript off opens `/run/`
- **THEN** they find InstaPods under their own server, with its price, its backups, a button to its page for Read, and that the link is a referral

#### Scenario: A visitor with a server
- **WHEN** a visitor presses the button of their own server
- **THEN** they are at the Docker command, on the same page
