## MODIFIED Requirements

### Requirement: Read is visibly part of the OpenTodo ecosystem
Every page SHALL open with the ecosystem bar, above the header: the marks and names of OpenTodo, Family, Read and Wall, Read marked as the current one, each linking to its own website, and a link to the ecosystem page of OpenTodo's website (`https://open-todo.app/ecosystem/`), the one page that says how they fit together; the site's former page (`/ecosystem/`) SHALL redirect there. The header SHALL name the app "OpenTodo Read". The home page hero SHALL carry a link "An app of the OpenTodo ecosystem" with OpenTodo's mark, to that same page. The site SHALL use OpenTodo's design tokens, its Inter font and its icon set, so it looks like OpenTodo's website.

#### Scenario: A visitor on a phone
- **WHEN** a visitor opens any page at 360 px wide without JavaScript
- **THEN** the ecosystem bar shows the four apps with their marks in one line, Read marked as current, and each links to its site

#### Scenario: From Read to OpenTodo
- **WHEN** a visitor wants to know what OpenTodo is
- **THEN** the ecosystem bar and the footer link to open-todo.app, and the home page's opening links to its ecosystem page

#### Scenario: An old link to the ecosystem page
- **WHEN** a visitor opens `/ecosystem/` or `/family/`
- **THEN** they are redirected to `https://open-todo.app/ecosystem/`

### Requirement: Blog
The site SHALL have no blog of its own: the apps share the one on OpenTodo's website. Every page SHALL link it from the header and the footer (`https://open-todo.app/blog/`), with its feed among the footer's community links, and from an Italian page the link SHALL carry `hreflang="en"`. Every address of Read's former blog SHALL redirect permanently: a post to the same post there, the feed to that blog's feed, anything else under `/blog/` to its OpenTodo Read category.

#### Scenario: An old link to a post
- **WHEN** someone follows `https://read.open-todo.app/blog/an-early-look/`
- **THEN** they land on `https://open-todo.app/blog/opentodo-read-early-look/`

#### Scenario: The blog from the header
- **WHEN** a visitor at 360 px with JavaScript off opens the menu and chooses Blog
- **THEN** they land on `https://open-todo.app/blog/`
