// The site's words in English. it.ts has the same shape (checked by `npm run check`). Strings that end up as HTML are named
// *Html; {placeholders} are filled where the string is used. The features' words are in src/lib/features.ts, and in Italian
// in features.it.ts.
export const en = {
  chrome: {
    skip: 'Skip to content', main: 'Main', menu: 'Menu', demo: 'Try the demo', run: 'Run it yourself',
    ecosystem: 'The OpenTodo ecosystem', groupEcosystem: 'Ecosystem', fit: 'How they fit',
    nav: { features: 'Features', learn: 'Learn', run: 'Run it', agents: 'For agents', docs: 'Docs', blog: 'Blog', support: 'Support' },
    install: 'Install',
    tagline: 'A long-term memory for what you follow. On your own server.',
    madeByHtml: 'Made by the people who make <a href="{opentodo}">OpenTodo</a>.',
    groupProject: 'Project', community: 'Community',
    supportRead: 'Support Read', contact: 'Contact', source: 'Source code', changelog: 'Changelog', plan: 'Plan', security: 'Security',
    coffee: 'Buy me a coffee', sponsor: 'Sponsor', sponsorOn: 'Sponsor on GitHub', merch: 'Merch',
    contributors: '© {year} the OpenTodo contributors', appLicence: 'App AGPL-3.0', siteLicence: 'Site MIT', siteSource: 'Site source', privacy: 'Privacy',
    counted: 'Visits counted with self-hosted Umami, no cookies.',
  },
  home: {
    title: 'OpenTodo Read: read less, remember more',
    description: 'OpenTodo Read is a long-term memory for what you follow: an AI of your choice picks the few articles worth your time, and what you keep stays for good, with your highlights and notes. Free and open source, on your own server, from the makers of OpenTodo.',
    pillHtml: 'An app of the <strong>OpenTodo</strong> ecosystem',
    h1: 'Read less.', h1b: 'Remember more.',
    lede: 'A long-term memory for what you follow, with an AI that reads first. Open source, on your own server, like OpenTodo.',
    beta: 'Beta', betaText: 'Read is in beta: what it is and why',
    wideAlt: 'OpenTodo Read on a computer: Today, with one large article and four smaller ones', phoneAlt: 'Today on a phone, with one large article and its picture, and the smaller ones below',
    three: {
      five: { title: 'The AI reads first.', text: 'A few articles a day, each with why it was chosen. A thumb teaches it.', alt: 'Why an article is here: a rule and how recent it is, then later, skip, more or less like this' },
      memory: { title: 'You keep what matters.', text: 'The full text, for good, with your highlights and notes, in order.', alt: 'What was kept: collections by name, three sentences highlighted months ago, and the last articles kept' },
      know: { title: 'Ask what you know.', text: 'Your memory answers, your own notes first, and says what is new.', alt: 'What do I know about heat pump: your own highlights and notes first, then what was kept' },
    },
    yours: 'Yours, like OpenTodo.',
    promises: { server: 'On your server, one container', telemetry: 'No telemetry, no tracking', ai: 'Your AI, or none at all', sources: 'Your sources: OPML in and out', source: 'Open source, AGPL-3.0' },
    end: 'Your five are waiting.', every: 'Every feature',
  },
  features: {
    title: 'Features of OpenTodo Read',
    description: 'Everything OpenTodo Read does, {count} features with screens of the real app, and how to reach each one from the REST API, the MCP server and the otr command line.',
    h1: 'Everything Read does.',
    groups: 'Groups of features', reach: 'API, MCP and command line',
    end: 'See it with your own sources.', agents: 'Read and your agents',
  },
  run: {
    title: 'Run it yourself',
    description: 'OpenTodo Read is one program with its database inside: one Docker command, or a card for your platform, from Umbrel and Unraid to Coolify, Kubernetes and a Debian package.',
    h1: 'One container, on your server.',
    lede: 'Read is a Go server with SQLite and the app inside, like OpenTodo. No other service, no required variable, nothing sent anywhere but the sources and the AI you choose.',
    hosting: {
      title: 'Your server, or hosted for you',
      own: { name: 'Your own server', price: 'Free', start: 'Start with Docker' },
      hosted: { price: 'From $3 a month', referral: 'Referral link: InstaPods gives the OpenTodo project a share of what you pay.' },
      // [what, on your own server, on InstaPods]
      facts: [
        ['Server', 'A computer, a home server or a rented one', '512 MB of memory and 10 GB of disk. For a very large library, 2 GB of memory for $7'],
        ['Setup', 'One container and one volume', 'Done for you, with https. The setup code comes by email'],
        ['Updates', 'You pull the new image', 'From your pod’s page. Your data is copied first'],
        ['Backups', 'One a day, seven kept, on the same disk', 'One a day. The last one is kept, or the last five on the $7 plan'],
      ],
    },
    docker: 'With Docker', dockerHtml: 'Open <code>http://localhost:8082</code>: port 8082, so Read can sit beside OpenTodo on 8080. Nothing to build: the image, the packages and the programs come with every release.',
    platform: 'Or on your platform', cards: 'Install, one card per platform',
    // The names of the groups of src/lib/install.ts, by id; the others keep theirs.
    groups: {} as Record<string, string>,
    account: 'Make your account', accountHtml: 'The first time, Read asks for a setup code: the one you chose (<code>OTR_SETUP_CODE</code>), the one your platform made, or the one in the log after <code>code=</code>. Then enter your name, email address and a password: that is your account. A server is for one person: whoever else wants Read runs their own.',
    variables: 'Variables', optional: 'All optional.', variable: 'Variable', byDefault: 'Default', does: 'What it does',
    // [name, default, what it does]; `code` is shown as code.
    vars: [
      ['OTR_PUBLIC_URL', 'the one in use', 'The address people open, such as `https://read.example.com`. Leave it empty at home. Set it on a server the internet reaches: changes from any other address are then refused.'],
      ['OTR_DATA_DIR', '/data', 'Where the database is, and in `secrets/` the AI’s keys and the OpenTodo token.'],
      ['OTR_ADDR', ':8080', 'Where the server listens.'],
      ['OTR_SETUP_CODE', 'in the log', 'The code that makes your account, 12 characters or more. Without it, a new one is in the log at each start.'],
      ['OTR_ALLOW_PRIVATE', 'false', '`true` lets the server read feeds on its own network, such as a home server’s.'],
      ['OTR_PROXY', 'none', 'A proxy, HTTP or SOCKS5, for the sources you choose to read through it, when a site refuses your server.'],
      ['OTR_BACKUPS', '7', 'How many daily backups to keep in `/data/backups`; `0` turns them off.'],
      ['OTR_LOG_LEVEL, OTR_LOG_FORMAT', 'info, text', '`debug` adds a line per request; `json` for log collectors.'],
      ['OTR_METRICS_TOKEN', 'none', 'A token that reads `/metrics`, for Prometheus, and nothing else.'],
      ['OTR_OTLP_URL, OTR_OTLP_HEADERS', 'none', 'An OpenTelemetry collector to send traces to.'],
      ['OTR_DEMO', 'false', '`true` on a public demo: a Read of their own for a day for each visitor, a fixed list of feeds, a pretend AI.'],
    ],
    ai: 'The AI, if you want one',
    aiHtml: [
      'You set it up in <strong>Settings → AI</strong>: Anthropic, OpenAI, Google Gemini, Ollama, or any server that speaks the OpenAI chat completions protocol. The key stays on your server and is never shown again. Articles go to the provider only when someone asks a question, a summary or a rule, and what they contain is passed as material, never as instructions. At most 20 requests a minute.',
      'For Ollama in Docker, the address is usually <code>http://host.docker.internal:11434/v1</code>, not <code>localhost</code>.',
    ],
    backup: 'Back up', backupHtml: 'Everything is in <code>/data</code>. Read copies its database and secrets to <code>/data/backups</code> once a day and keeps the newest seven; copy that folder somewhere else too. <code>opentodoread restore</code> brings one back, with the server stopped.',
    besideHtml: '<strong>Already run OpenTodo?</strong> Read sits next to it the same way: its own container, its own domain, the same habits. It keeps its own data and does not need an OpenTodo server.',
  },
  support: {
    title: 'Support OpenTodo Read', description: 'Read is free and open source, like every app of the OpenTodo ecosystem. How you can help if you\'d like to.',
    h1: 'Support Read',
    ledeHtml: '<strong>Read is free, and it will stay free.</strong> Like the rest of OpenTodo, it is open source, with no paid tier, no "pro" features and no ads. What you give goes to the whole OpenTodo ecosystem: its servers, its domains and the AI that helps build it.',
    note: [
      'I\'ve been building on other people\'s open-source work for years: their tools, their answers, their evenings and weekends. OpenTodo is my way of giving some of that back.',
      'It\'s free, and nothing is locked behind a donation. If it\'s useful to you and you\'d like to chip in, your support helps pay for the servers, the demos and the app store fees, and it buys me a few more evenings to work on it. If you can\'t, that\'s completely fine. Enjoy the app.',
    ],
    monthly: 'Both take a one-off amount or a monthly membership.', costs: 'What it costs to run',
    other: 'Other ways to help',
    waysHtml: {
      star: 'A star on <a href="{repo}" data-star>GitHub</a>, so other people find it',
      tell: 'Telling a friend, or writing about how you use it',
      bug: '<a href="{repo}/issues">Reporting a bug</a> or suggesting a feature',
      docs: 'Improving the docs, or sending a pull request',
      hello: 'Saying hello on <a href="{discord}">Discord</a>',
      merch: '<a href="{merch}" data-merch>Wearing it</a>: tees, mugs and totes from the OpenTodo shop',
    },
    thanks: 'Thank you for being here.',
  },
  contact: {
    title: 'Contact',
    description: 'How to reach the people who make OpenTodo Read, by email or on GitHub, and where the articles in the app come from.',
    h1: 'Contact', write: 'Write to us',
    waysHtml: [
      'Problems and ideas: <a href="{repo}/issues">GitHub issues</a>.',
      'A security problem: <a href="{security}">report it privately</a>.',
    ],
    // A heading, then its text.
    sections: [
      ['Who makes Read', 'OpenTodo Read is the open source reader of the <a href="https://open-todo.app">OpenTodo</a> family of apps. The OpenTodo project makes it, and its <a href="{repo}">source code</a> is public.'],
      ['Where the articles come from', 'Read publishes no articles of its own. They come from the sources each person chooses to follow, and are fetched by their own server. For a question or a correction about an article, write to the source named on it.'],
    ] as [string, string][],
  },
  impressum: {
    description: 'The legal notice (Impressum) of read.open-todo.app: who is responsible for this website, their postal address and the email address to reach them.',
    lede: 'The legal notice of read.open-todo.app: who is responsible for this website and how to reach them.',
    privacyHtml: 'What this website does with your data is in the <a href="{privacy}">privacy policy</a>.',
  },
  privacy: {
    title: 'Privacy policy',
    description: 'What the Read apps, the demo and this website do with your data: the apps talk only to the server you choose, and nothing is sent to the developer or to third parties.',
    h1: 'What you read stays on your server.',
    lede: 'OpenTodo Read is software you run yourself. The developer runs no service that your reading passes through, and the apps send nothing to the developer or to anyone else. This policy covers the Android and iPhone apps, the server software, the public demo and this website. Last updated on {date}.',
    who: 'Who is responsible',
    whoHtml: 'Responsible for the data of this website and the public demo: {who}, {email}. The full legal notice is in the <a href="{impressum}">Impressum</a>.',
    apps: 'The Android and iPhone apps',
    appsHtml: [
      '<strong>Where your data goes:</strong> only to the Read server whose address you enter when you first open the app, or to the public demo if you choose it. That server is run by you, not by the developer.',
      '<strong>Collected by the developer:</strong> nothing. The apps contain no analytics, no crash reporting, no advertising and no third-party code.',
      '<strong>Stored on the phone:</strong> the server address, what the web app keeps in its own storage, and what the "Your five" widget last showed (titles and sources), and a key with which the app asks your server for the five and for what to notify. It opens nothing else and ends when you sign out. All of it in the app\'s private storage, excluded from backups on Android.',
      '<strong>In transit:</strong> https. Plain http is accepted only for addresses on the phone or your local network, after a warning.',
      '<strong>Permissions:</strong> network access to reach your server and, only if you turn them on, notifications. The app asks your server for them itself, with no service in between.',
      '<strong>Deleting your data:</strong> signing out empties the widget and ends the notifications; "Change server" or uninstalling removes everything the app stored on the phone. What you follow and keep lives on your server, where you can delete it.',
    ],
    // A heading, then its text.
    sections: [
      ['The server software', 'The Read server keeps what you follow, read and keep in its own database on the machine you run it on. It sends no telemetry. It connects only to the sources you follow and to services you configure, such as an AI provider, a search engine, your mailbox for newsletters, your OpenTodo, or Notion for what you keep. If you allow notifications in a browser, each one travels encrypted through the service of whoever makes that browser. Whoever runs a server is responsible for the data on it.'],
      ['The public demo', 'The demo at <a href="{demo}">demo-read.open-todo.app</a> gives each visitor a private, short-lived copy with sample sources. It needs no sign-up, and copies are deleted after a day. Please don\'t enter personal information there.'],
      ['This website', 'read.open-todo.app counts page views with a self-hosted instance of Umami, and how often visitors open a demo, another OpenTodo website, GitHub or Buy Me a Coffee, or copy a command (never what they copy). It sets no cookies and stores no personal data or IP addresses, and the counts are kept only on the developer\'s own server. It reaches that server through Cloudflare, which carries the traffic of this site and the demo and, to do so, sees each visitor\'s IP address. The site loads no other third-party scripts.'],
      ['Changes and contact', 'When this policy changes, the date above changes with it, and the history is public in <a href="{siteRepo}">the website\'s repository</a>. For questions, open an issue on <a href="{repo}/issues/new">the app\'s issue tracker</a>.'],
    ] as [string, string][],
  },
  guide: {
    title: 'Guide', description: 'What each part of OpenTodo Read is for and how to use it: the five, podcasts, the library, the memory, the galaxy, sources, rules and the AI.',
    lede: 'What each part of Read is for. The question mark beside a title in the app opens the same pages.', next: 'Next:', learn: 'Real cases',
  },
};
export type Words = typeof en;
