## MODIFIED Requirements

### Requirement: Pages of the site
The site SHALL have a home page (`/`), Features (`/features/`), Learn (`/learn/`), Docs (`/docs/`), Run it (`/run/`), For agents (`/agents/`), Blog (`/blog/`), Support (`/support/`) and a 404 page. The header SHALL link them, Support last, and Try the demo (`https://demo-read.open-todo.app`), the only primary button in it. Below 768 px the links SHALL sit in a menu that opens without JavaScript.

#### Scenario: The menu without JavaScript
- **WHEN** a visitor at 360 px with JavaScript off opens the menu
- **THEN** the links to every page are shown

### Requirement: Support
The site SHALL have a Support page and, in the footer of every page, the ecosystem's community links (Buy me a coffee, GitHub Sponsors, Merch, Discord, X, RSS), drawn by the site with nothing loaded from those services. Support goes to the whole OpenTodo ecosystem; the maintainer's promises and costs SHALL be linked on OpenTodo's support page, not restated. The page SHALL have the shape of OpenTodo Family's: each way to give money (Buy me a coffee, GitHub Sponsors) as one button, in the hero, beside the maintainer's note, and the ways to help without a donation below.

#### Scenario: Help without money
- **WHEN** a visitor reads the Support page
- **THEN** it shows ways to help besides money: a star, telling a friend, reporting a bug, a pull request, Discord, the shop

#### Scenario: Asked once
- **WHEN** a visitor reads the Support page from top to bottom
- **THEN** the coffee and GitHub Sponsors buttons appear once
