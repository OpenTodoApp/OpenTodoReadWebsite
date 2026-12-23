## MODIFIED Requirements

### Requirement: A light home
The home page SHALL stay light (pixari, 2026-12-21: the site was too dense): the opening (what Read is: a long-term memory for what you follow, with an AI that reads first) with the app on a computer and a phone in front of it, three screens of the app with one title and one sentence each (the AI reads first, you keep what matters, ask what you know), the promises, and the way in, with links to Features, For agents and Install. Detail SHALL live on those pages, not on the home.

#### Scenario: A first visit
- **WHEN** a visitor opens the home page
- **THEN** they see what Read is, three screens and how to try it, without long lists or tables

### Requirement: Features
The Features page SHALL list every feature on the app's main branch, grouped, a card each as on OpenTodo Family's website, with a real screen of the app in light and dark or an icon. A card's title SHALL lead to the page that explains the feature, and the card SHALL open, without JavaScript, how to reach it besides the app: its REST routes, MCP tools and `otr` commands (`src/lib/features.ts`). A feature kept to people on purpose (AI setup, tokens) SHALL say so instead.

#### Scenario: A new feature in the app
- **WHEN** a feature reaches the app's main branch
- **THEN** it is added to the Features page with its screen or icon, its guide, its API, MCP and CLI
