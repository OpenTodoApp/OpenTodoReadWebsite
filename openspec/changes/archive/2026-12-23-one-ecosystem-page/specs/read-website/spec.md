## MODIFIED Requirements

### Requirement: Read is visibly part of the OpenTodo ecosystem
Every page SHALL open with the ecosystem bar, above the header: the marks and names of OpenTodo, Family and Read, Read marked as the current one, each linking to its own website, and a link to the ecosystem page of OpenTodo's website (`https://open-todo.app/ecosystem/`), the one page that says how the three fit together; the site's former page (`/ecosystem/`) SHALL redirect there. The header SHALL name the app "OpenTodo Read". The home page hero SHALL carry a link "An app of the OpenTodo ecosystem" with OpenTodo's mark, to that same page. The site SHALL use OpenTodo's design tokens, its Inter font and its icon set, so it looks like OpenTodo's website.

#### Scenario: A visitor on a phone
- **WHEN** a visitor opens any page at 360 px wide without JavaScript
- **THEN** the ecosystem bar shows the three apps with their marks in one line, Read marked as current, and each links to its site

#### Scenario: From Read to OpenTodo
- **WHEN** a visitor wants to know what OpenTodo is
- **THEN** the ecosystem bar and the footer link to open-todo.app, and the home page's opening links to its ecosystem page

#### Scenario: An old link to the ecosystem page
- **WHEN** a visitor opens `/ecosystem/` or `/family/`
- **THEN** they are redirected to `https://open-todo.app/ecosystem/`

### Requirement: A light home
The home page SHALL stay light (pixari, 2026-12-21: the site was too dense): the opening (what Read is: a long-term memory for what you follow, with an AI that reads first), three screens of the app with one title and one sentence each (the AI reads first, you keep what matters, ask what you know), the promises, and the way in, with links to Features, For agents and Install. Detail SHALL live on those pages, not on the home.

#### Scenario: A first visit
- **WHEN** a visitor opens the home page
- **THEN** they see what Read is, three screens and how to try it, without long lists or tables

### Requirement: Read and OpenTodo
The Features page SHALL show how Read works with OpenTodo: what goes, in what shape, and that done on one side is done on the other.

#### Scenario: Sending to OpenTodo
- **WHEN** a visitor opens `/features/#opentodo`
- **THEN** they read what Read sends to OpenTodo and that done on one side is done on the other

### Requirement: Pages of the site
The site SHALL have a home page (`/`), Features (`/features/`), Learn (`/learn/`), Docs (`/docs/`), Run it (`/run/`), For agents (`/agents/`), Blog (`/blog/`), Support (`/support/`) and a 404 page. The header SHALL link them and Try the demo (`https://demo-read.open-todo.app`), the only primary button in it. Below 768 px the links SHALL sit in a menu that opens without JavaScript.

#### Scenario: The menu without JavaScript
- **WHEN** a visitor at 360 px with JavaScript off opens the menu
- **THEN** the links to every page are shown
