# Working on the OpenTodo Read website

The public website of [OpenTodo Read](https://github.com/OpenTodoApp/OpenTodoRead), at https://read.open-todo.app,
deployed with Coolify from the `Dockerfile`. It follows OpenTodo's website
([OpenTodoApp/OpenTodoWebsite](https://github.com/OpenTodoApp/OpenTodoWebsite)) in look, structure and rules: when in
doubt, do what that site does, and read its code rather than guess.

## The bar

As good as OpenTodo's website: simple purpose, simple design. Cut taglines and helper text; if a page needs them, fix
the layout. Every page says that Read is an app of the OpenTodo ecosystem.

## Non-negotiables

1. **Specs before behaviour.** A change starts as an OpenSpec change (`/opsx:propose`, `/opsx:apply`,
   `/opsx:archive`); validate with `npx @fission-ai/openspec@1.14.0 validate --all --strict`. Constraints are in
   `openspec/config.yaml`.
2. **One ecosystem.** The ecosystem bar on every page, OpenTodo's tokens (`src/styles/tokens.css`), Inter and Lucide icons.
   No emoji as icons.
3. **Honest.** Describe what the app's main branch does, from its README, docs and code. What is not built says
   "Planned". Screenshots come from the running app, never drawn.
4. **No third-party scripts, no cookies.** The one exception is the self-hosted Umami (`SITE.analytics`), as on OpenTodo's website. Pages read without JavaScript, WCAG 2.2 AA in light and dark
   from 360 px.
5. **Keep it small.** A dependency needs an MIT-compatible licence and no network calls of its own; the pull request
   names it.

## On every change

- `npm run check`, `npm test`, `npm run build`, `npm run check:dist`, `npm run test:browser` (CI runs the same).
- Words are in `src/i18n/`, in English and Italian; Italian uses the app's own words (its `web/src/i18n/words.ts`).
- A change a person sees: `npm run serve` and `npm run shots`, look at every shot at 390 and 1280 px in light and
  dark, and attach them to the pull request.
- Pull request titles follow Conventional Commits (`feat(home): …`).
