// Every feature of Read on the app's main branch, for /features/: what it does, a real screen, and how
// to reach it besides the app (REST API, MCP tool, otr command). Names come from the app's code
// (internal/server routes and mcp.go, cmd/otr). A feature kept to the app on purpose says why in `only`.
export interface Access { api?: string[]; mcp?: string[]; cli?: string[]; only?: string }
export interface Feature { id: string; title: string; text: string; shot?: string; alt?: string; terminal?: string; more?: { href: string; label: string }; access: Access; tall?: boolean }
export interface Group { id: string; title: string; line: string; features: Feature[] }

export const GROUPS: Group[] = [
  {
    id: 'choose', title: 'Choose', line: 'Five a day, from everything, with the reasons in view.',
    features: [
      { id: 'five', title: 'Your five of today', text: 'Each morning Read chooses five articles from everything that came in, at most two from one source, and asks at the end: done, or keep going? The rest waits in Unread.', shot: 'reader-1280', alt: 'Your five of today as numbered cards beside the article that is open',
        access: { api: ['GET /api/v1/today', 'PUT /api/v1/today'], mcp: ['get_today', 'today_candidates', 'pick_today'], cli: ['otr today', 'otr today -pick'] } },
      { id: 'why', title: 'Why it is here, and a thumb to correct it', text: 'Every pick says why: several sources cover it, it follows up what you kept, you read that source, a rule of yours, or it is new. A thumb down gives its place to the next one and teaches Read what you want less of.', shot: 'f-five-why', alt: 'A pick of the five with its reason open and the thumbs to correct it', tall: true,
        access: { api: ['POST /api/v1/today/feedback/{id}', 'GET /api/v1/today/ideas'], mcp: ['correct_pick', 'list_corrections', 'pick_proposals'], cli: ['otr today -more ID', 'otr today -less ID', 'otr today -proposals'] } },
      { id: 'how', title: 'How the five are chosen, in your hands', text: 'Five signals, each with a weight you move. What your thumbs taught it, in words. And with an AI, a sentence of yours on what matters and what to leave out.', shot: 'f-set-today', alt: 'Settings, Your five: a slider for each signal, what Read learned, and the prompt for the AI',
        access: { api: ['GET /api/v1/today/how', 'PUT /api/v1/today/signals', 'PUT /api/v1/today/prompt'], mcp: ['how_five_are_chosen', 'weigh_signals', 'set_pick_prompt', 'draft_pick_prompt'], cli: ['otr today -how', 'otr today -weigh', 'otr today -prompt'] } },
    ],
  },
  {
    id: 'decide', title: 'Decide and read', line: 'Decide before you open, then read in peace.',
    features: [
      { id: 'later', title: 'Later, skip or keep, from the list', text: 'Every row has its decisions: read now, later (tonight, tomorrow morning, at the weekend, when you have time), into a collection, or skip. With keys or a swipe. Later comes back when you said.', shot: 'f-later-menu', alt: 'The list of articles with the decision bar of one row and the Later menu open', tall: true,
        access: { api: ['PATCH /api/v1/items/{id}', 'POST /api/v1/items/read'], mcp: ['read_later', 'mark_read', 'save_articles', 'label_articles'], cli: ['otr later ID -until tonight', 'otr mark ID', 'otr save ID', 'otr label NAME ID'] } },
      { id: 'article', title: 'An article, in a serif made for reading', text: 'The article opens beside the list, cleaned of what a page adds around it. Below it, similar articles of the last 30 days: the same news from another source, or the same subject.', shot: 'f-article', alt: 'An article open on the right, in a large serif, beside the five',
        access: { api: ['GET /api/v1/items/{id}', 'GET /api/v1/items/{id}/similar', 'POST /api/v1/items/{id}/summary'], mcp: ['read_article', 'similar_articles', 'summarize_article'], cli: ['otr read ID', 'otr summary ID'] } },
      { id: 'search', title: 'Search, and ask', text: 'Search everything you follow at once. With an AI, ask a question and get an answer from your articles, with the ones it used.', shot: 'f-search', alt: 'A search for night trains in everything, with the article that matches', tall: true,
        access: { api: ['GET /api/v1/items?q=', 'POST /api/v1/ask'], mcp: ['list_articles', 'ask_articles'], cli: ['otr list WORDS', 'otr ask QUESTION'] } },
    ],
  },
  {
    id: 'keep', title: 'Keep', line: 'A memory, not a pile of bookmarks.',
    features: [
      { id: 'memory', title: 'A memory that lasts', text: 'Keep an article and Read keeps its full text for good, in a category, found again by search through texts, highlights and notes.', shot: 'f-memory', alt: 'The memory: categories, kept articles and one kept article open',
        access: { api: ['POST /api/v1/memory', 'GET /api/v1/memory'], mcp: ['keep_articles', 'search_memory', 'read_kept', 'list_categories'], cli: ['otr keep ID', 'otr memory WORDS', 'otr kept ID', 'otr categories'] } },
      { id: 'marks', title: 'Highlights and notes', text: 'Select a passage to highlight it, add a note to it or to the whole article. They stay with the text and are searched with it.', shot: 'memory-1280', alt: 'A kept article with a highlighted passage and a note beside it',
        access: { api: ['POST /api/v1/memory/{id}/marks', 'PATCH /api/v1/marks/{id}'], mcp: ['read_kept'], cli: ['otr kept ID'] } },
      { id: 'know', title: 'What do I know about…?', text: 'Ask your memory about a subject: what you kept on it and when, your own highlights and notes first, and what is new about it since. With an AI, also a short answer from what you kept. Inside an article, Read tells you what you already know about it.',
        shot: 'f-know', alt: 'What do I know about full text: the highlights and notes first, then what was kept and what is new about it',
        access: { api: ['POST /api/v1/memory/ask', 'GET /api/v1/items/{id}/known'], mcp: ['what_do_i_know', 'known_of_article'], cli: ['otr know SUBJECT', 'otr know -ai SUBJECT'] } },
      { id: 'order', title: 'It orders itself', text: 'What you keep goes beside what is closest to it, by your rules or by the AI. Read links kept things to each other, and tells you when a new article follows one up.', shot: 'f-memory', alt: 'Kept articles placed in categories such as Technology, Databases',
        access: { api: ['POST /api/v1/memory/order', 'GET /api/v1/memory/echoes', 'GET /api/v1/memory/{id}/related'], mcp: ['order_memory', 'memory_echoes', 'related_kept', 'place_kept'], cli: ['otr order', 'otr echoes', 'otr place ID'] } },
      { id: 'backups', title: 'A backup every day', text: 'The server copies its database and secrets once a day and keeps the newest seven. Make one now before a big change, download one in the app, and restore one with a single command that checks every file before it touches anything.',
        terminal: `$ otr backup
Made 2026-12-21 19:56  read-20261221-195620.tar.gz  0.1 MB

$ otr backups
One a day, the newest 7 kept, in /data/backups on the server.
2026-12-21 19:56  read-20261221-195620.tar.gz  0.1 MB
2026-12-21 03:00  read-20261221-030000.tar.gz  0.1 MB

$ opentodoread restore read-20261221-195620.tar.gz`,
        more: { href: 'https://github.com/OpenTodoApp/OpenTodoRead/blob/main/docs/backups.md', label: 'How backups work' },
        access: { api: ['GET /api/v1/backups', 'POST /api/v1/backups'], mcp: ['list_backups', 'make_backup'], cli: ['otr backups', 'otr backup'] } },
      { id: 'statistics', title: 'What your reading adds up to', text: 'Every article of the period as a dot: arrived, opened, kept. When you read, which sources you open and which you never do, how your memory grows, what the AI costs. A few insights on top, found by plain rules, not by an AI. Only numbers are kept, never what you searched or asked.', shot: 'f-stats', alt: 'Statistics: 33 arrived, 17 opened, 7 kept, a dot for every article, an insight about when you read, and when you read by hour and day',
        access: { api: ['GET /api/v1/stats', 'PUT /api/v1/stats/prices'], mcp: ['reading_stats', 'set_ai_prices'], cli: ['otr stats', 'otr stats -prices MODEL=IN:OUT'] } },
    ],
  },
  {
    id: 'follow', title: 'Follow', line: 'A few sources or hundreds, cared for.',
    features: [
      { id: 'sources', title: 'Sources, with care', text: 'How much each source writes and how much of it you read. Which are broken, gone quiet, never opened, or loved. Change many at once.', shot: 'f-sources', alt: 'The sources page: four tiles for broken, never read, gone quiet and loved, then the list of sources',
        access: { api: ['GET /api/v1/sources', 'POST /api/v1/sources/bulk'], mcp: ['list_sources', 'source_care', 'change_sources'], cli: ['otr sources', 'otr sources -care GROUP'] } },
      { id: 'add', title: 'See a source before you follow it', text: 'Give the address of a site, a blog or a feed: Read finds the feed and shows what it would bring, how often it writes, and its latest articles.', shot: 'f-add-source', alt: 'Add a source: the preview of a feed with its latest articles and a Follow button',
        access: { api: ['POST /api/v1/sources/preview', 'POST /api/v1/sources'], mcp: ['preview_source'], cli: ['otr preview URL', 'otr add URL'] } },
      { id: 'newsletters', title: 'Newsletters, out of your inbox', text: 'Connect your mailbox once, with an app password. Read lists who sends you newsletters, you choose which to follow, and each becomes a source like any other. It only reads, over TLS, and never opens your personal mail, moves or deletes anything.', shot: 'f-newsletter', alt: 'Add a source, Newsletter: four newsletters found in the mailbox, ready to follow', tall: true,
        access: { api: ['GET /api/v1/mail', 'POST /api/v1/mail/senders', 'POST /api/v1/mail/check'], mcp: ['mail_newsletters', 'follow_newsletters', 'check_mail'], cli: ['otr mail', 'otr mail -follow ADDRESS', 'otr mail -check'] } },
      { id: 'watchers', title: 'Watchers', text: 'Words you want to hear about from now on. A watcher sits in the sidebar with how many new articles it found.', shot: 'f-watcher', alt: 'A watcher for night trains in the sidebar, with the article it found', tall: true,
        access: { api: ['GET /api/v1/watchers', 'POST /api/v1/watchers'], mcp: ['watch', 'list_watchers', 'watcher_news'], cli: ['otr watch WORDS', 'otr watch -news ID'] } },
      { id: 'rules', title: 'Rules you can read', text: 'When an article has these words, here, from this source: mark it read, save it, or put it in a collection. Before you save a rule, see what it would have taken in the last 30 days.', shot: 'f-rules', alt: 'A new rule for SQLite with the article it would have taken in the last 30 days',
        access: { api: ['GET /api/v1/rules', 'POST /api/v1/rules', 'POST /api/v1/rules/preview'], mcp: ['list_rules', 'add_rule', 'preview_rule', 'change_rule', 'rule_suggestions'], cli: ['otr rules', 'otr rules -action save WORD', 'otr rules -suggestions'] } },
      { id: 'fetching', title: 'Fetching and OPML', text: 'How often Read looks for new articles, for every source or one by one, and OPML in and out to come from another reader or leave for one.', shot: 'f-set-sources', alt: 'Settings, Sources: how often to fetch, fetch all now, import and export OPML',
        access: { api: ['PUT /api/v1/fetching', 'PUT /api/v1/sources/{id}/every', 'GET /api/v1/opml', 'POST /api/v1/opml'], mcp: ['change_sources'], cli: ['otr sources ID -every MIN', 'otr fetch'] } },
    ],
  },
  {
    id: 'connect', title: 'Connect', line: 'With OpenTodo, your AI and your agents.',
    features: [
      { id: 'opentodo', title: 'Read, then do, in OpenTodo', text: 'Link your own OpenTodo and choose what goes (later, your five, what you keep, or one article with a button), in what shape (a task per article, or a digest a day or a week) and where. Done there is read here, and back.', shot: 'f-set-opentodo', alt: 'Settings, OpenTodo: three steps and the address and token of your OpenTodo',
        access: { api: ['GET /api/v1/opentodo', 'PUT /api/v1/opentodo/choices', 'POST /api/v1/items/{id}/opentodo', 'POST /api/v1/opentodo/sync'], mcp: ['opentodo_link', 'send_to_opentodo', 'set_opentodo_choices', 'sync_opentodo'], cli: ['otr opentodo', 'otr opentodo ID', 'otr opentodo -sync'] } },
      { id: 'claude', title: 'Read in Claude', text: 'A plugin for Claude Code connects your Read and adds three commands: your five of today, what you know about a subject, and the care of your sources. For any other agent, two skills say which tool to use and what never to do.',
        terminal: `/plugin marketplace add OpenTodoApp/OpenTodoRead
/plugin install opentodo-read@opentodo-read

/opentodo-read:today     your five, read, keep or correct them
/opentodo-read:know      what you already know about a subject
/opentodo-read:sources   broken, quiet, never opened: what to fix`,
        access: { mcp: ['skills/opentodo-read-mcp'], cli: ['otr skill', 'otr skill -mcp'] } },
      { id: 'ai', title: 'Your AI, or none at all', text: 'Anthropic, OpenAI, Gemini, or a model on your network with Ollama. Try it before you save it. Without one, Read compares words itself; with an embedding model, it compares meaning.', shot: 'f-set-ai', alt: 'Settings, AI: provider, model, key with Try it, and the analysis of new articles',
        access: { only: 'Set up by you in the app: an agent can use the AI, never change it or read the key. No key? Your assistant over MCP can do the thinking instead.' } },
      { id: 'health', title: 'A server you can watch', text: 'For whoever runs it: /readyz for an uptime monitor, /metrics for Prometheus with a token of its own, traces to your OpenTelemetry collector, a request log, and ready-made alerts and a Grafana dashboard. No metric or log line names an article, a search or a person.',
        terminal: `$ otr health
ready: version 0.2.0, up 26h3m0s, 96.4 MB of memory
requests: 4210, 0 failed; half within 6 ms, 95% within 71 ms
database: 412.0 MB (log 4.1 MB), 51230 articles, 256 kept
sources: 183, 1 failing, 0 due
  k3n…  Old Blog: the server answered 404 (12 times)
search, articles: 51230 in 88412 vectors, 33.6 MB`,
        more: { href: 'https://github.com/OpenTodoApp/OpenTodoRead/blob/main/docs/observability.md', label: 'Watching the server' },
        access: { api: ['GET /api/v1/health'], mcp: ['server_health'], cli: ['otr health'] } },
      { id: 'agents', title: 'Tokens for agents and scripts', text: 'A token reads and orders your articles for the otr command line, scripts and AI agents over MCP. It cannot change your account, the AI or tokens.', shot: 'f-set-tokens', alt: 'Settings, Tokens: a token named laptop and a field to make a new one',
        access: { only: 'Made by a person in the app. Then: the REST API with a Bearer token, the MCP server at /mcp, otr login, and the Claude Code plugin with its skills (Docs › Read in Claude).' } },
    ],
  },
];
