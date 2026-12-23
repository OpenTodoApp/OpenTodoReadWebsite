## ADDED Requirements

### Requirement: The same events on the three websites
With the analytics on, the site SHALL count, besides page views, only these events, named as on open-todo.app: `cta-demo` (which app), `app-switch` (to which app's website), `cta-github` (the path), `cta-coffee`, and `install-copy` when text in a command block is copied. No event SHALL hold what a visitor types or copies. The privacy page SHALL say what is counted.

#### Scenario: From one app to another
- **WHEN** a visitor follows a link to the website of another app of the ecosystem
- **THEN** `app-switch` is counted with that app, and the link opens as it would without the analytics
