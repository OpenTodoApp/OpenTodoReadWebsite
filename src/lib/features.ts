// Every feature of Read on the app's main branch, for /features/: what it does, a real screen, and how
// to reach it besides the app (REST API, MCP tool, otr command). Names come from the app's code
// (internal/server routes and mcp.go, cmd/otr). A feature kept to the app on purpose says why in `only`.
import { FEATURES_IT, GROUPS_IT } from '../i18n/features.it';
import type { Lang } from '../i18n';

export interface Access { api?: string[]; mcp?: string[]; cli?: string[]; only?: string }
export interface Feature { id: string; title: string; text: string; /** A page of the app's guide, or an address. */ guide: string; /** A picture of the app, or an icon in its place. */ shot?: string; alt?: string; icon?: string; /** Two columns. */ wide?: boolean; /** The picture shows its lower half. */ end?: boolean; access: Access }
export interface Group { id: string; title: string; features: Feature[] }

export const GROUPS: Group[] = [
  {
    id: 'choose', title: 'Choose',
    features: [
      { id: 'five', title: 'Your five of today', text: 'Each morning, five articles from everything that came in, on one quiet page that ends.', guide: 'five', shot: 'phone-today', alt: 'Today on a phone, with one large article and its picture, and the smaller ones below',
        access: { api: ['GET /api/v1/today', 'PUT /api/v1/today'], mcp: ['get_today', 'today_candidates', 'pick_today'], cli: ['otr today', 'otr today -pick', 'otr halfway'] } },
      { id: 'why', title: 'Why it is here, and a thumb to correct it', text: 'Every pick says why it was chosen, and a thumb teaches Read what you want more or less of.', guide: 'five', shot: 'phone-why', alt: 'Why an article is here: a rule and how recent it is, then later, skip, more or less like this', end: true,
        access: { api: ['POST /api/v1/today/feedback/{id}', 'GET /api/v1/today/ideas'], mcp: ['correct_pick', 'list_corrections', 'pick_proposals'], cli: ['otr today -more ID', 'otr today -less ID', 'otr today -proposals'] } },
      { id: 'how', title: 'How the five are chosen, in your hands', text: 'Five signals with weights you move. With an AI, write what you want to read and try it first.', guide: 'five', shot: 'phone-how', alt: 'Settings, Your five: a field for your own words and a slider for each signal',
        access: { api: ['GET /api/v1/today/how', 'PUT /api/v1/today/signals', 'PUT /api/v1/today/prompt'], mcp: ['how_five_are_chosen', 'weigh_signals', 'set_pick_prompt', 'try_pick_prompt'], cli: ['otr today -how', 'otr today -weigh', 'otr today -prompt', 'otr today -try'] } },
      { id: 'back', title: 'Back after days away', text: 'After more than three days, the five are chosen from all of them. What else came in stays in Explore, or is skipped with one button and an Undo.', guide: 'five', icon: 'calendar',
        access: { api: ['POST /api/v1/today/again?days=', 'POST /api/v1/today/skip-rest'], mcp: ['get_today', 'skip_rest'], cli: ['otr today -days 10', 'otr today -skip-rest'] } },
      { id: 'explore', title: 'Explore the rest', text: 'One article out of the ordinary each day, then your folders, collections and watchers, and the whole list.', guide: 'explore', shot: 'wide-explore', alt: 'Explore: the field to find sites about a subject, an article from a source seldom opened, then two from each folder', wide: true,
        access: { api: ['GET /api/v1/explore', 'GET /api/v1/pins', 'PUT /api/v1/pins'], mcp: ['explore', 'list_pins', 'set_pins'], cli: ['otr explore', 'otr pins'] } },
      { id: 'search', title: 'Search, and ask', text: 'Search everything you follow at once, or ask a question and get an answer from your articles.', guide: 'search', shot: 'phone-search', alt: 'A search for “winter” in the Library, with three articles found and where each one is',
        access: { api: ['GET /api/v1/items?q=', 'POST /api/v1/ask'], mcp: ['list_articles', 'ask_articles'], cli: ['otr list WORDS', 'otr ask QUESTION'] } },
      { id: 'filters', title: 'Filters, and views to come back to', text: 'Only podcasts, books or videos, only what fits in 15 minutes, only what you left halfway. Save a search of filters as a view, and pin it.', guide: 'search', shot: 'phone-filters', alt: 'The filters under the search on a phone, with Podcasts and Under 15 min on, and the episodes that fit',
        access: { api: ['GET /api/v1/items?q=', 'POST /api/v1/watchers'], mcp: ['list_articles', 'watch'], cli: ["otr list 'kind:podcast minutes:<15'", "otr watch 'is:unread minutes:<5'"] } },
      { id: 'commands', title: 'Anywhere, from one field', text: '⌘K, or Ctrl+K, takes you to a source, a folder or any screen, and adds a source or a page. Every key of the app is one ? away.', guide: 'deciding', icon: 'command',
        access: { only: 'A field of the app. An agent has its tools, and otr its commands.' } },
      { id: 'keys', title: 'Your keys, your order', text: 'Change every key, or let the arrows do everything. Drag sources and folders into the order you want. Or read without the five, from the newest article down.', guide: 'deciding', icon: 'keyboard',
        access: { api: ['PUT /api/v1/sources/order'], mcp: ['arrange_sources', 'set_appearance'], cli: ['otr theme -key KEYS', 'otr sources -arrange', 'otr theme -five-first off'] } },
    ],
  },
  {
    id: 'decide', title: 'Decide and read',
    features: [
      { id: 'later', title: 'Later, skip or keep, from the list', text: 'The same four buttons on every article, a key, or a swipe: read, later, keep, skip. Or drag it where you want it.', guide: 'deciding', shot: 'phone-later', alt: 'An article just put off: “Later, when you have time”, with Show and Undo', end: true,
        access: { api: ['PATCH /api/v1/items/{id}', 'POST /api/v1/items/read', 'POST /api/v1/memory'], mcp: ['read_later', 'mark_read', 'keep_articles', 'label_articles'], cli: ['otr later ID -until tonight', 'otr mark ID', 'otr keep ID', 'otr label NAME ID'] } },
      { id: 'many', title: 'Many at once', text: 'Choose articles by hand, a whole list, or everything from one source. Read, put off, keep or skip them together, with one Undo.', guide: 'deciding', icon: 'square-check',
        access: { api: ['GET /api/v1/items/ids', 'POST /api/v1/items/bulk', 'POST /api/v1/items/bulk/undo'], mcp: ['change_articles'], cli: ['otr change skip ID ID', 'otr change read -source ID', 'otr change undo CODE'] } },
      { id: 'once', title: 'Each piece of news once', text: 'When several of your sources carry the same news, it is on one row, with the others under it. Read tells it on your server, without an AI.', guide: 'deciding', icon: 'newspaper',
        access: { api: ['GET /api/v1/items'], mcp: ['list_articles'], cli: ['otr list', 'otr theme -news-once off'] } },
      { id: 'library', title: 'A library where nothing gets lost', text: 'What you opened, put off, read, skipped and kept, by the day, with one search over everything. Each article says where it is.', guide: 'library', shot: 'wide-library', alt: 'The Library: what was touched today and yesterday, each article with its buttons, the lit one saying where it is', wide: true,
        access: { api: ['GET /api/v1/items?show=recent', 'GET /api/v1/items?show=toread', 'PATCH /api/v1/items/{id}'], mcp: ['list_articles', 'mark_read'], cli: ['otr list -show recent', 'otr list -show toread', 'otr mark ID'] } },
      { id: 'narrow', title: 'One article among thousands', text: 'Narrow the library to a source, a folder, a collection or a month, also while you search. On a computer each article takes one line.', guide: 'library', icon: 'search',
        access: { api: ['GET /api/v1/items/months', 'GET /api/v1/items?month='], mcp: ['list_months', 'list_articles'], cli: ['otr list -months', 'otr list -month 2026-03'] } },
      { id: 'save', title: 'Any page, for later', text: 'Add a web page by its address, or share it from your phone. A browser extension, loaded by hand for now, saves the page as you see it.', guide: 'deciding', icon: 'clock',
        access: { api: ['POST /api/v1/saved'], mcp: ['save_for_later'], cli: ['otr later ADDRESS'] } },
      { id: 'documents', title: 'Books and documents', text: 'An EPUB, a PDF, a Word document, a text or a picture, also dropped or pasted anywhere on Read. It becomes an article to read and highlight, with its original at hand.', guide: 'deciding', shot: 'phone-document', alt: 'The manual of a heat pump on a phone, a PDF read as text, with Text and Pages above it',
        access: { api: ['POST /api/v1/files', 'GET /api/v1/items/{id}/file'], mcp: ['save_document'], cli: ['otr later FILE', 'otr read ID -o FILE'] } },
      { id: 'article', title: 'An article, in a serif made for reading', text: 'The article takes the whole window, clean, with your notes beside it, and can be read aloud. With an AI, a summary in the language you choose.', guide: 'deciding', shot: 'phone-article', alt: 'An article open on a phone, in a large serif, with what you already know about it on top',
        access: { api: ['GET /api/v1/items/{id}', 'GET /api/v1/items/{id}/similar', 'POST /api/v1/items/{id}/summary'], mcp: ['read_article', 'similar_articles', 'summarize_article'], cli: ['otr read ID', 'otr summary ID'] } },
      { id: 'pages', title: 'By the page, in your letters', text: 'Turn an article a page at a time, as a book, or scroll it. Choose the size, the space between the lines, the width and one of four typefaces.', guide: 'deciding', icon: 'book-open',
        access: { only: 'A choice of each device, in the app.' } },
      { id: 'edited', title: 'What changed since you read it', text: 'Articles are edited after they come out. Read says when, and shows only the paragraphs that changed, the old words struck through.', guide: 'deciding', shot: 'wide-edited', alt: 'An article on a river, with the two paragraphs that were edited open under its title', wide: true,
        access: { api: ['GET /api/v1/items/{id}/changes'], mcp: ['article_changes'], cli: ['otr read ID -changes'] } },
      { id: 'translate', title: 'In your language', text: 'With an AI, an article or the words you select are translated into one of more than thirty languages. The app itself speaks English, Italian, Ukrainian and Russian.', guide: 'ai', icon: 'languages',
        access: { api: ['POST /api/v1/items/{id}/translation'], mcp: ['translate_article', 'explain_passage'], cli: ['otr translate ID -in LANGUAGE'] } },
      { id: 'listen', title: 'Podcasts, in a place of their own', text: 'The episode you left halfway, on the colours of its cover, then your podcasts and what is new. Read what is said, and press a line to hear it.', guide: 'listen', shot: 'wide-podcasts', alt: 'Podcasts: the episode to go on with beside its cover, another half heard, then the covers of six podcasts', wide: true,
        access: { api: ['GET /api/v1/items?show=listening', 'GET /api/v1/items?show=episodes'], mcp: ['halfway', 'list_articles'], cli: ['otr listen', 'otr listen -unread'] } },
      { id: 'queue', title: 'Up next', text: 'Line up episodes and articles, one after the other, or ask for what fits in 15, 30 or 60 minutes. It is the same on all your devices.', guide: 'listen', shot: 'wide-queue', alt: 'Up next: three episodes to hear, 27 minutes in all, and buttons to add what fits in 15, 30 or 60 minutes', wide: true,
        access: { api: ['GET /api/v1/queue', 'POST /api/v1/queue', 'POST /api/v1/queue/fill'], mcp: ['list_queue', 'change_queue'], cli: ['otr queue', 'otr queue ID', 'otr queue -fill 30'] } },
      { id: 'videos', title: 'Videos in the article', text: 'The videos of the channels you follow play in their article. YouTube is told nothing until you press play.', guide: 'deciding', icon: 'play',
        access: { api: ['GET /api/v1/items/{id}'], mcp: ['read_article'], cli: ['otr read ID'] } },
    ],
  },
  {
    id: 'keep', title: 'Keep',
    features: [
      { id: 'memory', title: 'A memory that lasts', text: 'Keep an article and its full text stays for good, in your collections, found again by search.', guide: 'memory', shot: 'wide-memory', alt: 'What was kept, in the Library: collections by name, three sentences highlighted months ago, and the last articles kept', wide: true,
        access: { api: ['POST /api/v1/memory', 'GET /api/v1/memory'], mcp: ['keep_articles', 'search_memory', 'read_kept', 'list_categories'], cli: ['otr keep ID', 'otr memory WORDS', 'otr kept ID', 'otr categories'] } },
      { id: 'marks', title: 'Highlights and notes', text: 'Highlight a passage or add a note. The bookmark of an article opens its note, its collections and its highlights without leaving it.', guide: 'memory', shot: 'phone-kept', alt: 'A kept article with a highlighted passage and its note',
        access: { api: ['POST /api/v1/memory/{id}/marks', 'PATCH /api/v1/marks/{id}'], mcp: ['read_kept'], cli: ['otr kept ID'] } },
      { id: 'know', title: 'What do I know about…?', text: 'Ask your memory what you know about a subject: your notes first, then what you kept and what is new.', guide: 'memory', shot: 'phone-know', alt: 'What do I know about heat pump: your own highlights and notes first, then what was kept',
        access: { api: ['POST /api/v1/memory/ask', 'GET /api/v1/items/{id}/known'], mcp: ['what_do_i_know', 'known_of_article'], cli: ['otr know SUBJECT', 'otr know -ai SUBJECT'] } },
      { id: 'again', title: 'Go back over a few', text: 'Up to five highlights, one at a time: soon, in a while or not again. Hide a word, and Read asks you first.', guide: 'memory', shot: 'phone-again', alt: 'A highlight on a phone with two words hidden, and the button Show it',
        access: { api: ['GET /api/v1/memory/given-back', 'PATCH /api/v1/marks/{id}'], mcp: ['change_highlight'], cli: ['otr highlights', 'otr highlight'] } },
      { id: 'collections', title: 'Collections', text: 'The one way to file things, still to read or kept: filled by you, a rule or the AI, and one inside another if you like. Share one as a feed.', guide: 'collections', shot: 'phone-collection', alt: 'The collection Heat pump on a phone, with three articles read and kept over the months',
        access: { api: ['GET /api/v1/labels', 'PUT /api/v1/items/{id}/labels/{label}', 'PUT /api/v1/labels/{label}/feed'], mcp: ['list_labels', 'label_articles', 'collect_articles', 'share_collection'], cli: ['otr labels', 'otr label NAME ID', 'otr share NAME'] } },
      { id: 'galaxy', title: 'Galaxy', text: 'Everything you follow and keep, on a map: what says much the same is close together, whoever wrote it.', guide: 'galaxy', shot: 'wide-galaxy', alt: 'The Galaxy: a map of articles with a dozen coloured themes, such as Night train and Bread, and their list', wide: true,
        access: { api: ['GET /api/v1/galaxy', 'GET /api/v1/galaxy/themes'], mcp: ['article_themes'], cli: ['otr galaxy', 'otr galaxy ID'] } },
      { id: 'order', title: 'It orders itself', text: 'What you keep goes beside what is closest to it, and Read tells you when something new follows it up.', guide: 'memory', icon: 'layers',
        access: { api: ['POST /api/v1/memory/order', 'GET /api/v1/memory/echoes', 'GET /api/v1/memory/{id}/related'], mcp: ['order_memory', 'memory_echoes', 'related_kept', 'place_kept'], cli: ['otr order', 'otr echoes', 'otr place ID'] } },
      { id: 'bring', title: 'From Readwise, Kindle, Pocket and Omnivore', text: 'Give Read the file: your links and highlights come into your memory. A whole Readwise Reader library comes with its texts, PDFs and what was still to read.', guide: 'memory', icon: 'upload',
        access: { api: ['POST /api/v1/memory/import', 'POST /api/v1/memory/import/preview'], mcp: ['import_highlights'], cli: ['otr import FILE', 'otr import CSV ZIP'] } },
      { id: 'share', title: 'Take your notes with you', text: 'Share a page of your highlights and notes, copy them as Markdown, or keep a folder such as one of Obsidian up to date.', guide: 'memory', shot: 'phone-share', alt: 'Share, on a phone: copy the highlights as Markdown, and a page of them with its address', end: true,
        access: { api: ['PUT /api/v1/memory/{id}/page', 'GET /api/v1/memory/export'], mcp: ['share_kept'], cli: ['otr share -kept ID', 'otr export -into FOLDER'] } },
      { id: 'backups', title: 'A backup every day', text: 'A backup every day, one now with a command, and a restore that checks every file first.', guide: 'https://github.com/OpenTodoApp/OpenTodoRead/blob/main/docs/backups.md', icon: 'shield-check',
        access: { api: ['GET /api/v1/backups', 'POST /api/v1/backups'], mcp: ['list_backups', 'make_backup'], cli: ['otr backups', 'otr backup'] } },
      { id: 'statistics', title: 'What your reading adds up to', text: 'What arrived, what you opened and what you kept, with a few insights found by plain rules.', guide: 'statistics', icon: 'book-open',
        access: { api: ['GET /api/v1/stats', 'PUT /api/v1/stats/prices'], mcp: ['reading_stats', 'set_ai_prices'], cli: ['otr stats', 'otr stats -prices MODEL=IN:OUT'] } },
    ],
  },
  {
    id: 'follow', title: 'Follow',
    features: [
      { id: 'sources', title: 'Sources, with care', text: 'How much each source writes and how much you read of it, and which ones need care.', guide: 'sources', shot: 'phone-sources', alt: 'The sources on a phone: the folders by name, then each source with its site',
        access: { api: ['GET /api/v1/sources', 'POST /api/v1/sources/bulk'], mcp: ['list_sources', 'source_care', 'change_sources'], cli: ['otr sources', 'otr sources -care GROUP'] } },
      { id: 'add', title: 'See a source before you follow it', text: 'Give an address, or a name such as @name@server on Mastodon and @name.bsky.social on Bluesky, and see what it would bring.', guide: 'sources', shot: 'phone-add', alt: 'Add a source: what a school’s site would bring, before following it',
        access: { api: ['POST /api/v1/sources/preview', 'POST /api/v1/sources'], mcp: ['preview_source'], cli: ['otr preview URL', 'otr add URL'] } },
      { id: 'find', title: 'New sites on a subject', text: 'Write a subject, and Read finds sites on the web that still write about it, with who recommends them. It uses a search engine of yours: Tavily, Brave, Exa or SearXNG.', guide: 'explore', icon: 'globe',
        access: { api: ['POST /api/v1/discover', 'POST /api/v1/discover/refused'], mcp: ['find_sources', 'refuse_site'], cli: ['otr find SUBJECT'] } },
      { id: 'follows', title: 'The people you follow', text: 'Give your account on Mastodon or Bluesky and choose, among those it follows, whom to read here. A thread is one article.', guide: 'sources', icon: 'users',
        access: { api: ['GET /api/v1/sources/follows', 'POST /api/v1/sources/follows'], mcp: ['list_follows', 'follow_follows'], cli: ['otr follows @NAME'] } },
      { id: 'changes', title: 'A page that changes, or its price', text: 'Follow a page to know when its price, its words or one piece of it changes. Each change is an article, the old and the new.', guide: 'sources', icon: 'tag',
        access: { api: ['POST /api/v1/sources/preview', 'POST /api/v1/sources'], mcp: ['preview_source', 'follow_source'], cli: ['otr preview URL -watch page', 'otr add URL -watch price'] } },
      { id: 'archive', title: 'The whole archive of a blog', text: 'A feed has the latest articles. Read can go back for the older ones the site still gives, years of them, as already read.', guide: 'sources', icon: 'archive',
        access: { api: ['POST /api/v1/sources/bulk'], mcp: ['change_sources'], cli: ['otr sources ID -archive on'] } },
      { id: 'watchers', title: 'Watchers', text: 'Words you want to hear about from now on. A dot in the sidebar says they found something. With a search engine of yours they look on the whole web too.', guide: 'watchers', shot: 'phone-watcher', alt: 'A watcher for Harbour Street with the articles it found',
        access: { api: ['GET /api/v1/watchers', 'POST /api/v1/watchers'], mcp: ['watch', 'change_watcher', 'list_watchers', 'watcher_news'], cli: ['otr watch WORDS', 'otr watch -news ID', 'otr watch ID -web on'] } },
      { id: 'notify', title: 'Notifications, only for what you choose', text: 'A watcher or a source can notify your phone or computer. Browsers tell you within minutes. The Android app asks your server now and then, so its own come later; the iPhone app gets them in its next version.', guide: 'watchers', icon: 'bell',
        access: { api: ['PATCH /api/v1/watchers/{id}', 'POST /api/v1/sources/bulk'], mcp: ['change_watcher', 'change_sources'], cli: ['otr watch ID -notify on', 'otr sources ID -notify on'] } },
      { id: 'newsletters', title: 'Newsletters, out of your inbox', text: 'Connect your mailbox once and choose which newsletters to follow, or subscribe with an address of yours that follows them by itself. Read never moves or deletes a letter.', guide: 'newsletters', icon: 'inbox',
        access: { api: ['GET /api/v1/mail', 'POST /api/v1/mail/senders', 'POST /api/v1/mail/check', 'POST /api/v1/mail/address'], mcp: ['mail_newsletters', 'follow_newsletters', 'check_mail', 'newsletter_address'], cli: ['otr mail', 'otr mail -follow ADDRESS', 'otr mail -check', 'otr mail -address new'] } },
      { id: 'paid', title: 'What you pay for, whole', text: 'A subscription that comes by mail arrives whole. For the others, the browser extension gives Read each article as you open it on the site, signed in.', guide: 'sources', icon: 'key-round',
        access: { api: ['POST /api/v1/saved'], only: 'You are the one signed in, in your browser: Read never has the password or the session.' } },
      { id: 'rules', title: 'Rules, in blocks', text: 'When an article like this arrives, do that. You see what a rule would have taken in the last 30 days. With an AI, write it as you would say it.', guide: 'rules', shot: 'phone-rules', alt: 'A rule in blocks on a phone: anywhere contains database, then what to do with it',
        access: { api: ['GET /api/v1/rules', 'POST /api/v1/rules', 'POST /api/v1/rules/preview'], mcp: ['list_rules', 'add_rule', 'preview_rule', 'change_rule', 'rule_suggestions'], cli: ['otr rules', 'otr rules -say SENTENCE', 'otr rules -if title=sqlite -do keep', 'otr rules -suggestions'] } },
      { id: 'fetching', title: 'Fetching and OPML', text: 'How often Read fetches, for all sources or one by one, and OPML in and out.', guide: 'sources', icon: 'download',
        access: { api: ['PUT /api/v1/fetching', 'PUT /api/v1/sources/{id}/every', 'GET /api/v1/opml', 'POST /api/v1/opml'], mcp: ['change_sources'], cli: ['otr sources ID -every MIN', 'otr fetch'] } },
    ],
  },
  {
    id: 'connect', title: 'Connect',
    features: [
      { id: 'opentodo', title: 'Read, then do, in OpenTodo', text: 'What is not for now becomes a task in your own OpenTodo, and done there is read here. Your other apps are one press away, at the foot of the sidebar.', guide: 'opentodo', shot: 'wide-opentodo', alt: 'Settings, OpenTodo: three steps and the address and token of your OpenTodo', wide: true,
        access: { api: ['GET /api/v1/opentodo', 'PUT /api/v1/opentodo/choices', 'POST /api/v1/items/{id}/opentodo', 'POST /api/v1/opentodo/sync', 'GET /api/v1/opentodo/apps'], mcp: ['opentodo_link', 'send_to_opentodo', 'set_opentodo_choices', 'sync_opentodo'], cli: ['otr opentodo', 'otr opentodo ID', 'otr opentodo -sync'] } },
      { id: 'services', title: 'To Notion, a folder or a script', text: 'What you keep goes there by itself, with your highlights and notes: a database in Notion, Markdown files that Obsidian opens, or JSON for n8n, Zapier or Make.', guide: 'services', shot: 'wide-services', alt: 'Settings, Other services: Notion, a folder of files and an address of yours, each with Connect', wide: true,
        access: { api: ['GET /api/v1/services', 'PUT /api/v1/services/{name}/choices', 'POST /api/v1/services/{name}/send'], mcp: ['list_services', 'set_service_choices', 'send_to_service'], cli: ['otr services', 'otr services NAME -sync'] } },
      { id: 'claude', title: 'Read in Claude', text: 'Ask Claude about what you follow and kept, on the web, computer and phone, or in Claude Code with a plugin.', guide: '/docs/claude/', icon: 'bot',
        access: { mcp: ['skills/opentodo-read-mcp'], cli: ['otr skill', 'otr skill -mcp'] } },
      { id: 'ai', title: 'Your AI, or none at all', text: 'Anthropic, OpenAI, Gemini or a local model with Ollama, or none: Read still works without one. A slow one at home can take up to an hour.', guide: 'ai', icon: 'sparkles',
        access: { only: 'Set up by you in the app: an agent can use the AI, never change it or read the key. No key? Your assistant over MCP can do the thinking instead.' } },
      { id: 'health', title: 'A server you can watch', text: '/readyz, /metrics for Prometheus, traces and a request log, none of which names what you read.', guide: 'https://github.com/OpenTodoApp/OpenTodoRead/blob/main/docs/observability.md', icon: 'monitor',
        access: { api: ['GET /api/v1/health'], mcp: ['server_health'], cli: ['otr health'] } },
      { id: 'agents', title: 'Connected apps', text: 'What uses your Read, and what else you can connect: agents, scripts, the command line. Each has a token of its own, which cannot change your account, the AI or tokens.', guide: 'agents', icon: 'key-round',
        access: { only: 'Made by a person in the app. Then: the REST API with a Bearer token, the MCP server at /mcp, otr login, and the Claude Code plugin with its skills (Docs › Read in Claude).' } },
      { id: 'signin', title: 'Sign in with your own provider', text: 'Any OpenID Connect provider you run, with its second factor and passkeys. Only the account you connect can come in.', guide: 'account', icon: 'lock',
        access: { only: 'Connected by you in the app. Agents and otr go on with their own tokens.' } },
    ],
  },
];

/** The features in the words of a language; a missing one fails the build. */
export const groupsIn = (lang: Lang): Group[] => (lang === 'en' ? GROUPS : GROUPS.map((g) => {
  const words = GROUPS_IT[g.id];
  if (!words) throw new Error(`features.it.ts: no words for the group ${g.id}`);
  return { ...g, ...words, features: g.features.map((f) => {
    const { only, ...own } = FEATURES_IT[f.id] ?? {};
    if (!own.title || Boolean(own.alt) !== Boolean(f.alt) || Boolean(only) !== Boolean(f.access.only)) throw new Error(`features.it.ts: the words for ${f.id} are missing or incomplete`);
    return { ...f, ...own, access: f.access.only ? { ...f.access, only } : f.access };
  }) };
}));
