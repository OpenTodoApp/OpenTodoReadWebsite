// Every feature of Read on the app's main branch, for /features/: what it does, a real screen, and how
// to reach it besides the app (REST API, MCP tool, otr command). Names come from the app's code
// (internal/server routes and mcp.go, cmd/otr). A feature kept to the app on purpose says why in `only`.
import { FEATURES_IT, GROUPS_IT } from '../i18n/features.it';
import type { Lang } from '../i18n';

export interface Access { api?: string[]; mcp?: string[]; cli?: string[]; only?: string }
export interface Feature { id: string; title: string; text: string; shot?: string; alt?: string; terminal?: string; more?: { href: string; label: string }; access: Access; tall?: boolean }
export interface Group { id: string; title: string; line: string; features: Feature[] }

export const GROUPS: Group[] = [
  {
    id: 'choose', title: 'Choose', line: 'Five a day, from everything, with the reasons in view.',
    features: [
      { id: 'five', title: 'Your five of today', text: 'Each morning, five articles from everything that came in, then: done, or keep going?', shot: 'reader-1280', alt: 'Your five of today as numbered cards beside the article that is open',
        access: { api: ['GET /api/v1/today', 'PUT /api/v1/today'], mcp: ['get_today', 'today_candidates', 'pick_today'], cli: ['otr today', 'otr today -pick'] } },
      { id: 'why', title: 'Why it is here, and a thumb to correct it', text: 'Every pick says why it was chosen, and a thumb teaches Read what you want more or less of.', shot: 'f-five-why', alt: 'A pick of the five with its reason open and the thumbs to correct it', tall: true,
        access: { api: ['POST /api/v1/today/feedback/{id}', 'GET /api/v1/today/ideas'], mcp: ['correct_pick', 'list_corrections', 'pick_proposals'], cli: ['otr today -more ID', 'otr today -less ID', 'otr today -proposals'] } },
      { id: 'how', title: 'How the five are chosen, in your hands', text: 'Five signals with weights you move, and with an AI, a sentence of yours on what matters.', shot: 'f-set-today', alt: 'Settings, Your five: a slider for each signal, what Read learned, and the prompt for the AI',
        access: { api: ['GET /api/v1/today/how', 'PUT /api/v1/today/signals', 'PUT /api/v1/today/prompt'], mcp: ['how_five_are_chosen', 'weigh_signals', 'set_pick_prompt', 'draft_pick_prompt'], cli: ['otr today -how', 'otr today -weigh', 'otr today -prompt'] } },
    ],
  },
  {
    id: 'decide', title: 'Decide and read', line: 'Decide before you open, then read in peace.',
    features: [
      { id: 'later', title: 'Later, skip or keep, from the list', text: 'Read now, later, into a collection or skip, straight from the list, with a key or a swipe.', shot: 'f-later-menu', alt: 'The list of articles with the decision bar of one row and the Later menu open', tall: true,
        access: { api: ['PATCH /api/v1/items/{id}', 'POST /api/v1/items/read', 'POST /api/v1/memory'], mcp: ['read_later', 'mark_read', 'keep_articles', 'label_articles'], cli: ['otr later ID -until tonight', 'otr mark ID', 'otr keep ID', 'otr label NAME ID'] } },
      { id: 'article', title: 'An article, in a serif made for reading', text: 'The article opens beside the list, clean, with similar articles from other sources below it.', shot: 'f-article', alt: 'An article open on the right, in a large serif, beside the five',
        access: { api: ['GET /api/v1/items/{id}', 'GET /api/v1/items/{id}/similar', 'POST /api/v1/items/{id}/summary'], mcp: ['read_article', 'similar_articles', 'summarize_article'], cli: ['otr read ID', 'otr summary ID'] } },
      { id: 'search', title: 'Search, and ask', text: 'Search everything you follow at once, or ask a question and get an answer from your articles.', shot: 'f-search', alt: 'A search for night trains in everything, with the article that matches', tall: true,
        access: { api: ['GET /api/v1/items?q=', 'POST /api/v1/ask'], mcp: ['list_articles', 'ask_articles'], cli: ['otr list WORDS', 'otr ask QUESTION'] } },
    ],
  },
  {
    id: 'keep', title: 'Keep', line: 'A memory, not a pile of bookmarks.',
    features: [
      { id: 'memory', title: 'A memory that lasts', text: 'Keep an article and its full text stays for good, in a category, found again by search.', shot: 'f-memory', alt: 'The memory: categories, kept articles and one kept article open',
        access: { api: ['POST /api/v1/memory', 'GET /api/v1/memory'], mcp: ['keep_articles', 'search_memory', 'read_kept', 'list_categories'], cli: ['otr keep ID', 'otr memory WORDS', 'otr kept ID', 'otr categories'] } },
      { id: 'marks', title: 'Highlights and notes', text: 'Highlight a passage or add a note; they stay with the text and are searched with it.', shot: 'memory-1280', alt: 'A kept article with a highlighted passage and a note beside it',
        access: { api: ['POST /api/v1/memory/{id}/marks', 'PATCH /api/v1/marks/{id}'], mcp: ['read_kept'], cli: ['otr kept ID'] } },
      { id: 'know', title: 'What do I know about…?', text: 'Ask your memory what you know about a subject: your notes first, then what you kept and what is new.',
        shot: 'f-know', alt: 'What do I know about full text: the highlights and notes first, then what was kept and what is new about it',
        access: { api: ['POST /api/v1/memory/ask', 'GET /api/v1/items/{id}/known'], mcp: ['what_do_i_know', 'known_of_article'], cli: ['otr know SUBJECT', 'otr know -ai SUBJECT'] } },
      { id: 'routes', title: 'Routes', text: 'String what you keep along a question or a subject; the line turns where an article contradicts it.', shot: 'learn-route-line', alt: 'A route about heat pumps: a line through three kept articles that turns at the one that contradicts, with others offered below',
        access: { api: ['GET /api/v1/routes', 'POST /api/v1/routes', 'POST /api/v1/routes/{id}/steps'], mcp: ['list_routes', 'read_route', 'open_route', 'add_to_route'], cli: ['otr routes', 'otr routes -new TITLE', 'otr routes ID -add KEPT_ID'] } },
      { id: 'order', title: 'It orders itself', text: 'What you keep goes beside what is closest to it, and Read tells you when something new follows it up.', shot: 'f-memory', alt: 'Kept articles placed in categories such as Technology, Databases',
        access: { api: ['POST /api/v1/memory/order', 'GET /api/v1/memory/echoes', 'GET /api/v1/memory/{id}/related'], mcp: ['order_memory', 'memory_echoes', 'related_kept', 'place_kept'], cli: ['otr order', 'otr echoes', 'otr place ID'] } },
      { id: 'backups', title: 'A backup every day', text: 'A backup every day, one now with a command, and a restore that checks every file first.',
        terminal: `$ otr backup
Made 2026-12-21 19:56  read-20261221-195620.tar.gz  0.1 MB

$ otr backups
One a day, the newest 7 kept, in /data/backups on the server.
2026-12-21 19:56  read-20261221-195620.tar.gz  0.1 MB
2026-12-21 03:00  read-20261221-030000.tar.gz  0.1 MB

$ opentodoread restore read-20261221-195620.tar.gz`,
        more: { href: 'https://github.com/OpenTodoApp/OpenTodoRead/blob/main/docs/backups.md', label: 'How backups work' },
        access: { api: ['GET /api/v1/backups', 'POST /api/v1/backups'], mcp: ['list_backups', 'make_backup'], cli: ['otr backups', 'otr backup'] } },
      { id: 'statistics', title: 'What your reading adds up to', text: 'What arrived, what you opened and what you kept, with a few insights found by plain rules.', shot: 'f-stats', alt: 'Statistics: 33 arrived, 17 opened, 7 kept, a dot for every article, an insight about when you read, and when you read by hour and day',
        access: { api: ['GET /api/v1/stats', 'PUT /api/v1/stats/prices'], mcp: ['reading_stats', 'set_ai_prices'], cli: ['otr stats', 'otr stats -prices MODEL=IN:OUT'] } },
    ],
  },
  {
    id: 'follow', title: 'Follow', line: 'A few sources or hundreds, cared for.',
    features: [
      { id: 'sources', title: 'Sources, with care', text: 'How much each source writes and how much you read of it, and which ones need care.', shot: 'f-sources', alt: 'The sources page: four tiles for broken, never read, gone quiet and loved, then the list of sources',
        access: { api: ['GET /api/v1/sources', 'POST /api/v1/sources/bulk'], mcp: ['list_sources', 'source_care', 'change_sources'], cli: ['otr sources', 'otr sources -care GROUP'] } },
      { id: 'add', title: 'See a source before you follow it', text: 'Give an address and see what a source would bring before you follow it.', shot: 'f-add-source', alt: 'Add a source: the preview of a feed with its latest articles and a Follow button',
        access: { api: ['POST /api/v1/sources/preview', 'POST /api/v1/sources'], mcp: ['preview_source'], cli: ['otr preview URL', 'otr add URL'] } },
      { id: 'newsletters', title: 'Newsletters, out of your inbox', text: 'Connect your mailbox once and choose which newsletters to follow; Read only reads, never moves or deletes.', shot: 'f-newsletter', alt: 'Add a source, Newsletter: four newsletters found in the mailbox, ready to follow', tall: true,
        access: { api: ['GET /api/v1/mail', 'POST /api/v1/mail/senders', 'POST /api/v1/mail/check'], mcp: ['mail_newsletters', 'follow_newsletters', 'check_mail'], cli: ['otr mail', 'otr mail -follow ADDRESS', 'otr mail -check'] } },
      { id: 'watchers', title: 'Watchers', text: 'Words you want to hear about from now on, in the sidebar with what they found. They can also notify your phone or computer.', shot: 'f-watcher', alt: 'A watcher for night trains in the sidebar, with the article it found', tall: true,
        access: { api: ['GET /api/v1/watchers', 'POST /api/v1/watchers'], mcp: ['watch', 'change_watcher', 'list_watchers', 'watcher_news'], cli: ['otr watch WORDS', 'otr watch -news ID', 'otr watch ID -notify on'] } },
      { id: 'rules', title: 'Rules you can read', text: 'Rules you can read, with a preview of what they would have taken in the last 30 days.', shot: 'f-rules', alt: 'A new rule for SQLite with the article it would have taken in the last 30 days',
        access: { api: ['GET /api/v1/rules', 'POST /api/v1/rules', 'POST /api/v1/rules/preview'], mcp: ['list_rules', 'add_rule', 'preview_rule', 'change_rule', 'rule_suggestions'], cli: ['otr rules', 'otr rules -action save WORD', 'otr rules -suggestions'] } },
      { id: 'fetching', title: 'Fetching and OPML', text: 'How often Read fetches, for all sources or one by one, and OPML in and out.', shot: 'f-set-sources', alt: 'Settings, Sources: how often to fetch, fetch all now, import and export OPML',
        access: { api: ['PUT /api/v1/fetching', 'PUT /api/v1/sources/{id}/every', 'GET /api/v1/opml', 'POST /api/v1/opml'], mcp: ['change_sources'], cli: ['otr sources ID -every MIN', 'otr fetch'] } },
    ],
  },
  {
    id: 'connect', title: 'Connect', line: 'With OpenTodo, your AI and your agents.',
    features: [
      { id: 'opentodo', title: 'Read, then do, in OpenTodo', text: 'What is not for now becomes a task in your own OpenTodo, and done there is read here.', shot: 'f-set-opentodo', alt: 'Settings, OpenTodo: three steps and the address and token of your OpenTodo',
        access: { api: ['GET /api/v1/opentodo', 'PUT /api/v1/opentodo/choices', 'POST /api/v1/items/{id}/opentodo', 'POST /api/v1/opentodo/sync'], mcp: ['opentodo_link', 'send_to_opentodo', 'set_opentodo_choices', 'sync_opentodo'], cli: ['otr opentodo', 'otr opentodo ID', 'otr opentodo -sync'] } },
      { id: 'claude', title: 'Read in Claude', text: 'A plugin for Claude Code with three commands, and two skills for any other agent.',
        terminal: `/plugin marketplace add OpenTodoApp/OpenTodoRead
/plugin install opentodo-read@opentodo-read

/opentodo-read:today     your five, read, keep or correct them
/opentodo-read:know      what you already know about a subject
/opentodo-read:sources   broken, quiet, never opened: what to fix`,
        access: { mcp: ['skills/opentodo-read-mcp'], cli: ['otr skill', 'otr skill -mcp'] } },
      { id: 'ai', title: 'Your AI, or none at all', text: 'Anthropic, OpenAI, Gemini or a local model with Ollama, or none: Read still works without one.', shot: 'f-set-ai', alt: 'Settings, AI: provider, model, key with Try it, and the analysis of new articles',
        access: { only: 'Set up by you in the app: an agent can use the AI, never change it or read the key. No key? Your assistant over MCP can do the thinking instead.' } },
      { id: 'health', title: 'A server you can watch', text: '/readyz, /metrics for Prometheus, traces and a request log, none of which names what you read.',
        terminal: `$ otr health
ready: version 0.2.0, up 26h3m0s, 96.4 MB of memory
requests: 4210, 0 failed; half within 6 ms, 95% within 71 ms
database: 412.0 MB (log 4.1 MB), 51230 articles, 256 kept
sources: 183, 1 failing, 0 due
  k3n…  Old Blog: the server answered 404 (12 times)
search, articles: 51230 in 88412 vectors, 33.6 MB`,
        more: { href: 'https://github.com/OpenTodoApp/OpenTodoRead/blob/main/docs/observability.md', label: 'Watching the server' },
        access: { api: ['GET /api/v1/health'], mcp: ['server_health'], cli: ['otr health'] } },
      { id: 'agents', title: 'Tokens for agents and scripts', text: 'A token for the command line, scripts and agents; it cannot change your account, the AI or tokens.', shot: 'f-set-tokens', alt: 'Settings, Tokens: a token named laptop and a field to make a new one',
        access: { only: 'Made by a person in the app. Then: the REST API with a Bearer token, the MCP server at /mcp, otr login, and the Claude Code plugin with its skills (Docs › Read in Claude).' } },
    ],
  },
];

/** The features in the words of a language; a missing one fails the build. */
export const groupsIn = (lang: Lang): Group[] => (lang === 'en' ? GROUPS : GROUPS.map((g) => {
  const words = GROUPS_IT[g.id];
  if (!words) throw new Error(`features.it.ts: no words for the group ${g.id}`);
  return { ...g, ...words, features: g.features.map((f) => {
    const { more, only, ...own } = FEATURES_IT[f.id] ?? {};
    if (!own.title || Boolean(own.alt) !== Boolean(f.alt) || Boolean(more) !== Boolean(f.more) || Boolean(only) !== Boolean(f.access.only)) throw new Error(`features.it.ts: the words for ${f.id} are missing or incomplete`);
    return { ...f, ...own, more: f.more && { ...f.more, label: more! }, access: f.access.only ? { ...f.access, only } : f.access };
  }) };
}));
