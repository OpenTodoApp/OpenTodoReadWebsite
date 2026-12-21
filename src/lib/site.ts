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
    line: 'Everything you follow, five a day, and a memory for what matters.',
    href: '/',
    demo: 'https://demo-read.open-todo.app',
    repo: 'https://github.com/OpenTodoApp/OpenTodoRead',
  },
] as const;

export type AppId = (typeof ECOSYSTEM)[number]['id'];

/** The header's destinations. */
export const NAV = [
  { href: '/#five', label: 'Features', match: '' },
  { href: '/run/', label: 'Run it', match: '/run/' },
  { href: '/agents/', label: 'For agents', match: '/agents/' },
  { href: '/ecosystem/', label: 'Ecosystem', match: '/ecosystem/' },
];
