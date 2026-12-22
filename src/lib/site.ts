// Every address the site links to, in one place. Facts about the app come from its repository
// (README.md, docs/coolify.md, PLAN.md); re-read them when the app changes.
export const SITE = {
  name: 'OpenTodo Read',
  url: 'https://read.open-todo.app',
  demo: 'https://demo-read.open-todo.app',
  repo: 'https://github.com/OpenTodoApp/OpenTodoRead',
  siteRepo: 'https://github.com/OpenTodoApp/OpenTodoReadWebsite',
  coolify: 'https://github.com/OpenTodoApp/OpenTodoRead/blob/main/docs/coolify.md',
  changelog: 'https://github.com/OpenTodoApp/OpenTodoRead/blob/main/CHANGELOG.md',
  security: 'https://github.com/OpenTodoApp/OpenTodoRead/blob/main/SECURITY.md',
  plan: 'https://github.com/OpenTodoApp/OpenTodoRead/blob/main/PLAN.md',
  coffee: 'https://buymeacoffee.com/pixari',
  sponsor: 'https://github.com/sponsors/pixari',
  // Plain links, as on OpenTodo's website: nothing is loaded from these services.
  merch: 'https://opentodo.myspreadshop.de',
  discord: 'https://discord.gg/mmSsuCRduD',
  x: 'https://x.com/opentodoapp',
  openTodoSupport: 'https://open-todo.app/support/',
  /** Self-hosted Umami (no cookies), as OpenTodo's website: this website only; the app never loads analytics. */
  analytics: { src: 'https://analytics.pixari.dev/script.js', websiteId: 'ee8ecd5b-029d-4ed7-86e2-90f612bd350d' },
};

/** The OpenTodo ecosystem: one look, one way to run, one set of promises. Read is one of three. */
export const ECOSYSTEM = [
  {
    id: 'opentodo',
    name: 'OpenTodo',
    what: 'Tasks',
    line: 'The task manager you host yourself: projects, reminders, sharing, offline on every device.',
    href: 'https://open-todo.app',
    demo: 'https://demo.open-todo.app',
    repo: 'https://github.com/OpenTodoApp/OpenTodo',
  },
  {
    id: 'family',
    name: 'OpenTodoFamily',
    what: 'Home',
    line: 'For people who live together: chores, shopping by aisle, meals and lists, on your OpenTodo server.',
    href: 'https://open-todo.app/get/family/',
    demo: 'https://demo-family.open-todo.app',
    repo: 'https://github.com/OpenTodoApp/OpenTodoFamily',
  },
  {
    id: 'read',
    name: 'OpenTodo Read',
    what: 'Reading',
    line: 'A long-term memory for what you follow, with an AI that reads first.',
    href: '/',
    demo: 'https://demo-read.open-todo.app',
    repo: 'https://github.com/OpenTodoApp/OpenTodoRead',
  },
] as const;

export type AppId = (typeof ECOSYSTEM)[number]['id'];

/** The header's destinations. */
export const NAV = [
  { href: '/features/', label: 'Features', match: '/features/' },
  { href: '/learn/', label: 'Learn', match: '/learn/' },
  { href: '/run/', label: 'Run it', match: '/run/' },
  { href: '/agents/', label: 'For agents', match: '/agents/' },
  { href: '/docs/', label: 'Docs', match: '/docs/' },
  { href: '/blog/', label: 'Blog', match: '/blog/' },
  { href: '/ecosystem/', label: 'Ecosystem', match: '/ecosystem/' },
];

/** Who writes on the blog (as OpenTodo's website, src/content/authors.json). */
export const AUTHORS = {
  raffaele: { name: 'Raffaele Pizzari', url: 'https://pixari.dev' },
} as const;

/** Read ↔ OpenTodo (OpenTodoRead PR 37). On the app's main branch since 2026-12-21; false makes the site say "Coming soon". */
export const OPENTODO_LINK_SHIPPED = true;
/** The newest post the hero points to. */
export const BETA_POST = '/blog/read-is-in-beta/';
