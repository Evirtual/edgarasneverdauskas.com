export const site = {
  name: "Edgaras Neverdauskas",
  title: "Product Engineer",
  // Also the meta/OG/manifest description — re-exported by seo.ts and read by
  // scripts/generate-assets.mjs, so the manifest cannot drift from the page.
  description:
    "Product Engineer building modern web, AI, fintech and Web3 products with React, TypeScript and Next.js.",
  tagline:
    "I build modern software products from idea to production across web, AI, data, fintech and Web3.",
  location: "Kampot, Cambodia",
  email: "contact@edgarasneverdauskas.com",
  phone: "+855 81 680 954",
  url: "https://edgarasneverdauskas.com",
  linkedin: "https://linkedin.com/in/edgarasneverdauskas",
  github: "https://github.com/Evirtual",
  // The build stories: how each of these projects was actually made, counted from git and the
  // session logs. Its own site, linked from the footer rather than the nav — it is where someone
  // goes after the work, not instead of it.
  articles: "https://articles.edgarasneverdauskas.com",
  // The short posts for Ko-fi, Facebook, Instagram and LinkedIn, in the same design as Articles.
  posts: "https://posts.edgarasneverdauskas.com",
  cvPath: "/Edgaras_Neverdauskas_CV.pdf",
  stack: ["React", "TypeScript", "Next.js", "AI", "Web3", "Fintech"],
  yearsExperience: "10+",
  // Signals both paths: employment and advisory work.
  availability: "Open to new roles & advisory work",
};

// These describe the problems worth thinking through together, not the stack
// they happen to be built on. No engagement formats are promised here — the
// shape of any work is decided per conversation, not advertised up front.
export type Service = {
  title: string;
  summary: string;
  points: string[];
};

export const services: Service[] = [
  {
    title: "Product Direction",
    summary:
      "You have an idea, an MVP, or something already running, and you're not sure what should come next. Product thinking grounded in real experience building and shipping software.",
    points: [
      "What the product actually solves, and for whom",
      "What belongs in the first version, and what can wait",
      "Features and complexity you don't need",
      "Whether the current direction still makes sense",
    ],
  },
  {
    title: "UI/UX & Product Review",
    summary:
      "We go through something together — a site, an app, a user flow, a Figma file. I look at it as a user would, and from the perspective of someone who understands what it takes to build it.",
    points: [
      "User flows and steps that could be removed",
      "Where the interface is likely to lose people",
      "Information hierarchy and simplification",
      "How it holds up on a phone",
    ],
  },
  {
    title: "Technical Approach",
    summary:
      "You know roughly what you want to build and want another perspective before committing real time or money. Whether I end up building any of it is a separate question.",
    points: [
      "Feasibility, and how hard this really is",
      "Implementation approach and practical architecture",
      "Build it, or use something that already exists",
      "Where something is being over-engineered",
    ],
  },
  {
    title: "AI & Product Opportunities",
    summary:
      "Where AI genuinely improves what you're building or how you work — and, just as often, where it only adds cost and risk.",
    points: [
      "Practical AI features worth building",
      "Where AI is unnecessary",
      "Ideas that are far cheaper to build than they used to be",
      "Judging an AI idea on product and technical grounds",
    ],
  },
];

export type ProjectLink = {
  label: string;
  url: string;
};

/** One app inside a project that is a collection, such as the Arcade's games. */
export type ProjectApp = {
  name: string;
  kind: string;
  /** Square icon, shown at the height of the text beside it. */
  logo?: string;
  url: string;
  source?: string;
  article?: string;
};

export type Project = {
  slug: string;
  name: string;
  logo?: string;
  role: string;
  /** Year the work began. Rendered as "Since <year>" — deliberately open-ended,
      because these products stay alive and an end year would rot each January. */
  started: string;
  summary: string;
  problem: string;
  ownership: string[];
  challenges: string[];
  decisions: string[];
  tech: string[];
  links: ProjectLink[];
  note?: string;
  /** The apps a collection holds, each with its own live page; shown under the summary, headed appsTitle. */
  appsTitle?: string;
  apps?: ProjectApp[];
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "css-3d-lab",
    name: "CSS 3D Lab",
    logo: "/logos/css-3d-lab.svg",
    role: "Independent Product Engineer",
    started: "2026",
    summary:
      "A free, growing gallery of 3D models built with CSS — solids, product mockups, text, controls, loaders and whole scenes — each running live beside a step-by-step explanation and copy-paste code you can edit in the page.",
    problem:
      "CSS 3D tutorials show one spinning cube and stop. The hard parts are left out: closing a rounded box so you cannot see into it, keeping a scene the same shape at card size and in full screen, knowing what genuinely needs JavaScript. And code copied from a gallery usually depends on that gallery's build.",
    ownership: [
      "Product, design and implementation end to end — every model, the gallery, a page for every model and group, and the tooling that keeps them consistent",
      "Every model in two forms: the site's own Sass, and a standalone HTML/CSS snippet with no build step, which the build refuses to ship without",
      "An editor in the page: change the snippet and the model re-renders in a sandboxed frame, saved in the browser only",
      "A camera that holds at every size: perspective lives inside the zoomed scene, so a model looks the same in a card, a dialog and a 4K full screen",
      "Media made at build time: a share image for every page and a vertical download video for every model, filmed from the built site by headless Chromium and ffmpeg",
      "Search: a real page per model and per group, with structured data, canonical addresses and a sitemap",
      "A ledger that decides whether a release goes out: automated checks over every model — the written view contract, how each model looks on every surface it appears on, motion, the files the export dialog hands out, share images, keyboard and pause, box sizing, text contrast and frame times — each writing a verdict per model onto a board",
    ],
    challenges: [
      "Sizing and centring very different shapes evenly: element boxes miss what a ::before draws and count what clip-path cuts away, so the measurement is taken from the pixels actually drawn",
      "Rounded 3D boxes leak: at every corner you could see into an empty box, until a plate behind each face closed it",
      "Proving every model works: a QA pass plays each one the way its badge promises — hover, drag, click, scroll — and flags any that do not change on screen or spill out of their card",
      "Keeping a gallery of animated scenes cheap: a model only exists in the page while its card is near the screen",
      "A pass is only true of the code it ran on: a verdict expires when the model changes, or when any shared file on its render path does, so the board can say “passed on older code” instead of showing a green tick that quietly stopped being true",
    ],
    decisions: [
      "Pure CSS wherever it can be, which is most of them; where JavaScript is needed it only feeds numbers in, and CSS still does all the drawing",
      "Vite, TypeScript and Sass, with no UI framework and no 3D library",
      "Download videos served from a GitHub release rather than the site, so they do not count against the host's bandwidth; each deploy checks every file is there at its recorded size",
      "Free and open source under MIT, with no accounts and no ads; cookie-free analytics, and a coffee link instead of a paywall",
      "Nothing ships on a claim: the release gate is the ledger itself, and ready means both halves — every check holding over every model, and nothing on the board being old",
    ],
    tech: [
      "TypeScript",
      "Vite",
      "Sass",
      "CSS 3D transforms",
      "Playwright",
      "ffmpeg",
      "PWA",
      "GitHub Actions",
      "GitHub Pages",
    ],
    links: [
      { label: "Live product", url: "https://css3dlab.edgarasneverdauskas.com" },
      { label: "Source", url: "https://github.com/Evirtual/css-3d-lab" },
      { label: "Article", url: "https://articles.edgarasneverdauskas.com/css-3d-lab/" },
      { label: "The ledger", url: "https://articles.edgarasneverdauskas.com/css-3d-lab-ledger/" },
    ],
    note: "Every model ships its snippet, its explanation and its video free — the snippet is checked at build time, so a model without copy-paste code cannot be published.",
    featured: true,
  },
  {
    slug: "jarvis",
    name: "J.A.R.V.I.S.",
    logo: "/logos/jarvis.svg",
    role: "Independent Product Engineer",
    started: "2026",
    summary:
      "An Iron Man–style console that talks back: the machine's real readings on a HUD, a voice, and a thread for every subject you run by talking — answered through Gemini or ChatGPT with your own key, kept on your device and sent only to the service it belongs to.",
    problem:
      "Every AI chat is a text box. Nothing from the machine reaches it, and a long conversation is one scroll where the third subject buries the first. And the moment a product holds people's API keys it needs a server, accounts and billing, and their questions pass through someone else's logs.",
    ownership: [
      "Product, design and implementation end to end — the console, its server and the serverless web version",
      "The board: every subject is a window, threads dropped together or grouped on request share a bubble, and a context web — worked out locally, with no model call — shows what else on the board shares a thread's subject",
      "One back end shared by both versions, handed only a place to read keys from, so the PC and the web page cannot drift apart",
      "The voice: the opening sentence sent for synthesis the moment it is complete, the rest gathered into one passage sent just before the voice would run dry, all scheduled back to back on the audio clock, so he starts talking about a second after the first words",
      "A command parser so everything you can click can also be said — acting only when a command is the whole of what was said — and a fixed set of directives the model may use to operate the console itself",
      "Web search only when a question needs it, and a Quick / Balanced / Thorough thinking setting per service: a greeting went from 7.8 to 2.8 seconds",
      "Real telemetry on the PC — per-core CPU, the GPU, a network sweep — and the honest equivalents a browser can measure for the web version",
      "The first-run guide, the QA log (127 numbered fixes), 118 unit tests and 21 end-to-end scenarios run in CI against a fake service, and the docs",
    ],
    challenges: [
      "Speaking while the answer is still streaming: where a sentence ends, what to say first when the opening runs long, and holding the last quarter-second back to trim the silence a service leaves at the join",
      "Free tiers run out under real use — web grounding first, then the voice — so an account's voice and hearing models are tried in turn and a spent one rests; a spent search allowance means an answer without the web, a spent voice the device's own; every refusal is said in plain words, and the other service answers if nothing has been said yet",
      "A version with no server at all: the browser measures what it genuinely can, and a Content Security Policy lets the page's requests reach only the two services and a few keyless reading sources",
      "Where an answer belongs: a local guess, then the model's own choice, each sent replies to the wrong place — so every answer now goes into the thread in front, the console decides, and the model only names a new thread, with a directive",
    ],
    decisions: [
      "Bring your own key, kept on the device: no accounts, no billing, no server costs, and nothing to leak",
      "Two services only, Gemini first because its free tier needs no card; speech models running in the browser were built, measured and dropped — five to ten times slower than the services' own voice and hearing",
      "The connection layer takes its services as a parameter, so it is unit-tested with fakes rather than with a key",
      "Vanilla TypeScript, no UI framework: windows are plain DOM over a canvas that draws the core, and a reading is written only when it changes",
      "Free and open source under AGPL-3.0, supported by a coffee rather than a subscription",
    ],
    tech: [
      "TypeScript",
      "Vite",
      "Node.js",
      "Web Audio",
      "Canvas",
      "Web Speech API",
      "Gemini API",
      "OpenAI API",
      "PWA",
      "GitHub Actions",
      "GitHub Pages",
    ],
    links: [
      { label: "Live product", url: "https://jarvis.edgarasneverdauskas.com" },
      { label: "Source", url: "https://github.com/Evirtual/jarvis" },
      { label: "Article", url: "https://articles.edgarasneverdauskas.com/jarvis/" },
    ],
    note: "It runs as a PC app with its own server, or as a page on GitHub Pages with none — the same code, and the same behaviour, because the back end is one module given two places to keep keys.",
    featured: true,
  },
  {
    slug: "arcade",
    name: "Arcade",
    logo: "/logos/arcade.svg",
    role: "Independent Product Engineer",
    started: "2026",
    summary:
      "Seven free-play browser games built in one week — a slot, blackjack, poker, scratch cards, Sudoku, an escape room and a match-3 puzzle — each an installable app that works offline, with free credits only and no real money, behind one arcade room that opens them.",
    problem:
      "Ordinary game ideas, the kind people have made for decades. The question was the process: how far one person can direct an AI coding agent from a phone, game after game, without letting a broken build reach the people playing — and what has to be in place so that speed does not cost correctness.",
    ownership: [
      "Product direction for all seven: each game began as one message, and every change after it came from playing the build on a phone and saying what felt off",
      "Claude Code wrote the games, their tests and the tooling; I reviewed by playing, decided what stayed, and asked for the checks that later caught real bugs",
      "A shared kit every game installs, pinned to a release: an offline cache, a UI test runner in a real browser, and one deploy workflow",
      "Deploys gated on tests: engine tests and in-browser UI tests must pass before GitHub Pages publishes — 20 of 284 runs failed in the week, and none of those builds went live",
      "The arcade room: one cabinet per game in its own colours, each opening the live game",
      "The write-up: a story per game and the numbers behind the week, counted from git, CI and the session logs",
    ],
    challenges: [
      "Fair odds that are shown, not implied: prize tables and payouts are simulated before they ship, and the rules say plainly when a feature tips the game toward the player",
      "Computer poker players that are not stupid and never peek: a test plays 2,400 hands and fails unless skill levels rank as promised, another checks no robot reads a hidden card",
      "Layouts that hold on every phone: twice a prize came out wider than its spot in the CI browser, and once a Sudoku board shrank in an older engine — each stopped before release",
      "Smooth on a mid-range phone: a lag felt on a Pixel 6 in the match-3 started performance work across every game",
    ],
    decisions: [
      "Plain HTML, CSS and JavaScript with no build step and no framework, so a game is its files",
      "Free credits only, no money, no ads, nothing to buy; progress stays on the device",
      "Each game in its own repository and on its own address, with the kit as a versioned dependency rather than copied code",
      "Nothing goes live on a claim: the deploy is the test run, and a failed run publishes nothing",
    ],
    tech: [
      "JavaScript",
      "HTML",
      "CSS",
      "Service workers",
      "Playwright",
      "PWA",
      "GitHub Actions",
      "GitHub Pages",
      "Claude Code",
    ],
    links: [
      { label: "Arcade room", url: "https://arcade.edgarasneverdauskas.com" },
      { label: "Article", url: "https://articles.edgarasneverdauskas.com/arcade-week/" },
      { label: "Shared kit", url: "https://github.com/Evirtual/arcade-kit" },
    ],
    appsTitle: "The seven games",
    apps: [
      { name: "Chime Rush 40", kind: "Slot machine", logo: "/logos/arcade/chime-rush-40.png", url: "https://chimerush40.edgarasneverdauskas.com", source: "https://github.com/Evirtual/chime-rush-40", article: "https://articles.edgarasneverdauskas.com/arcade-chime-rush-40/" },
      { name: "Nightcap", kind: "Blackjack", logo: "/logos/arcade/nightcap.png", url: "https://nightcap.edgarasneverdauskas.com", source: "https://github.com/Evirtual/nightcap", article: "https://articles.edgarasneverdauskas.com/arcade-nightcap/" },
      { name: "Velvet River", kind: "Texas Hold'em", logo: "/logos/arcade/velvet-river.png", url: "https://velvetriver.edgarasneverdauskas.com", source: "https://github.com/Evirtual/velvet-river", article: "https://articles.edgarasneverdauskas.com/arcade-velvet-river/" },
      { name: "Lucky Foil", kind: "Scratch cards", logo: "/logos/arcade/lucky-foil.png", url: "https://luckyfoil.edgarasneverdauskas.com", source: "https://github.com/Evirtual/lucky-foil", article: "https://articles.edgarasneverdauskas.com/arcade-lucky-foil/" },
      { name: "Jade Lattice", kind: "Sudoku", logo: "/logos/arcade/jade-lattice.png", url: "https://jadelattice.edgarasneverdauskas.com", source: "https://github.com/Evirtual/jade-lattice", article: "https://articles.edgarasneverdauskas.com/arcade-jade-lattice/" },
      { name: "Lilac Lantern", kind: "Escape room", logo: "/logos/arcade/lilac-lantern.png", url: "https://lilaclantern.edgarasneverdauskas.com", source: "https://github.com/Evirtual/lilac-lantern", article: "https://articles.edgarasneverdauskas.com/arcade-lilac-lantern/" },
      { name: "Pebble Tide", kind: "Match-3 puzzle", logo: "/logos/arcade/pebble-tide.png", url: "https://pebbletide.edgarasneverdauskas.com", source: "https://github.com/Evirtual/pebble-tide", article: "https://articles.edgarasneverdauskas.com/arcade-pebble-tide/" },
    ],
    note: "Built from 19 to 26 December 2026: 479 commits across the games, 776 tests every deploy must pass, and 487 messages from me — counted from git, CI and the session logs.",
    featured: true,
  },
  {
    slug: "timeline",
    name: "Timeline",
    logo: "/logos/timeline.svg",
    role: "Independent Product Engineer",
    started: "2026",
    summary:
      "A comparative timeline: organisations run as rows against a shared quarterly axis, so reading down a column shows who shipped what in the same three months. The first dataset is the AI race.",
    problem:
      "A chronology of one company is a Wikipedia article. The question nobody can answer in a single view is the comparative one — when GPT-4 shipped, what did Anthropic have in market, and how long did the others take to respond?",
    ownership: [
      "Product concept, data model and implementation end to end",
      "A zod-backed content schema where each category is its own JSON file, free to extend a shared minimal contract",
      "The race grid: CSS Grid against a quarterly axis, with weighted events and empty stretches folded into a labelled break",
      "Editor-style pan and zoom — wheel, drag, pinch and keyboard — written directly rather than taken from a library",
      "A separate phone view, because eight columns of quarters cannot be compared on a 360px screen",
      "Researching, dating and sourcing every event, and the script that verifies the citations still resolve",
    ],
    challenges: [
      "Event density: the field produced more in 2023–2025 than in the twenty years before, so a year-per-row axis collapses into an unreadable pile",
      "Making a horizontally scrolling grid usable with a mouse, where a wheel does nothing and the scrollbar is the only way across",
      "Keeping a pinned column pinned — padding on the scrolling content silently unsticks it, because it pins to the scrollport rather than the padded box",
    ],
    decisions: [
      "Organisations as rows rather than columns: eight columns put five on screen, which defeats the comparison the product exists for",
      "Quarters rather than years, with a weight on every event so the default view carries the significant ones and a control reveals the rest",
      "A source URL required on every event by the schema, day-precise dates even though the view groups by quarter, and tests for dangling references, duplicate ids and future dates",
      "No pan-and-zoom library — the carousel ones fight a free-scrolling grid and the gesture ones were more than one handler needed",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "zod",
      "Vitest",
      "Playwright",
      "CSS Grid",
      "GitHub Actions",
    ],
    links: [
      { label: "Live product", url: "https://timeline.edgarasneverdauskas.com" },
      { label: "Source", url: "https://github.com/Evirtual/timeline" },
    ],
    note: "Built to hold more than one dataset — the category switcher appears when a second one exists, so a single tab never reads as an unfinished feature.",
    featured: true,
  },
  {
    slug: "ampuno",
    name: "Ampuno",
    logo: "/logos/ampuno.png",
    role: "Founder & Product Engineer",
    started: "2026",
    summary:
      "An electric-vehicle catalogue and comparison platform: structured EV data, search, filtering, and side-by-side model comparison built for clarity at scale.",
    problem:
      "Buyers researching EVs are stuck with inconsistent spec sheets. Ampuno takes the public OpenEV Data releases, validates them without inferring missing values, and turns hundreds of models into one comparable, searchable catalogue.",
    ownership: [
      "Full product and engineering ownership, end to end",
      "Data ingestion, normalization and validation pipeline for hundreds of vehicle models and 1,000+ variants",
      "Application architecture, search/filtering, model and trim pages, and comparison UX",
      "Test strategy, SEO/canonical metadata and deployment workflow",
    ],
    challenges: [
      "Normalizing inconsistent EV specification data into a single reliable schema, without filling gaps with guesses",
      "Keeping search and filtering fast and accurate across a large, frequently-updated dataset",
      "Structuring comparison UX so dense technical data stays scannable",
    ],
    decisions: [
      "Next.js App Router with static generation for model and trim pages, prioritizing SEO and load speed",
      "A validation layer between raw source data and the rendered catalogue to catch bad or incomplete records before they ship",
      "Vitest for data/logic correctness and Playwright for end-to-end verification of search, filtering and comparison flows",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Vitest",
      "Playwright",
      "Tailwind CSS",
      "zod",
      "SEO / canonical metadata",
      "Analytics",
    ],
    links: [{ label: "Live product", url: "https://ampuno.com" }],
    featured: true,
  },
  {
    slug: "self-aware-writing",
    name: "Self-Aware Writing",
    logo: "/logos/selfawarewriting.svg",
    role: "Author & Product Engineer",
    started: "2026",
    summary:
      "A living book that notices you while you read it — it knows where you are, remembers where you stopped, and won't build if the prose contradicts itself.",
    problem:
      "The reader's own attention is the subject, so the interface has to follow progress and memory without accounts or tracking — and the prose makes claims about itself that a later edit can quietly falsify.",
    ownership: [
      "Concept, writing and product design — the book and the software are one artifact",
      "Astro/TypeScript architecture where a chapter is one Markdown file everything else derives from",
      "Custom remark/rehype plugins for stanza breaks and in-chapter page splitting",
      "Reader behaviour: two reading modes, theme, progress, resume, offline PWA",
      "A checker for the claims the book makes about itself, plus 75 Playwright tests run across desktop, mobile and Safari",
    ],
    challenges: [
      "Chapters quote each other, so editing one file can falsify a sentence in another",
      "The text promises a moment with no words on screen, which the page break has to deliver",
      "Splitting pages at the AST level so the rail, pager and progress agree in both modes",
    ],
    decisions: [
      "Astro's file-format build, so the rebuild kept the URLs the hand-written site had published",
      "Continuous reading by default and paged on request, with every page in the HTML either way",
      "Self-checks run in CI, so a contradiction between chapters fails the build",
      "Reader state in localStorage only — no analytics, no accounts, nothing leaving the browser",
    ],
    tech: [
      "Astro",
      "TypeScript",
      "Playwright",
      "remark / rehype",
      "PWA / Service Worker",
      "Markdown content",
      "GitHub Actions",
      "SEO / sitemap",
    ],
    links: [
      { label: "Live product", url: "https://selfawarewriting.com" },
      { label: "Article", url: "https://articles.edgarasneverdauskas.com/self-aware-writing/" },
    ],
    note: "Deliberately unfinished — chapters are added as they are written, and the next one sits listed and locked in the sidebar before it exists.",
    featured: true,
  },
  {
    slug: "atunicorn",
    name: "@unicorn",
    logo: "/logos/atunicorn.png",
    role: "Founder & Product Engineer",
    started: "2021",
    summary:
      "A long-running social and self-expression product, in continuous iteration since 2021 — product direction, authentication, profiles, posts and media, built and rebuilt as the platform matured.",
    problem:
      "Building a consumer social product that survives multiple technology and design iterations without losing continuity of product direction or user data.",
    ownership: [
      "Product direction and UX across multiple platform iterations",
      "Authentication, user profiles, posts and media upload flows",
      "Responsive application architecture, rewritten in TypeScript in 2026",
      "Ongoing iteration and modernization of the technology stack",
    ],
    challenges: [
      "Maintaining product continuity through several rounds of architecture and stack changes",
      "Rewriting a live product with real users in TypeScript, with unit and browser tests added along the way",
      "Iterating on a live consumer product without a dedicated backend team",
    ],
    decisions: [
      "Firebase as a managed backend to keep infrastructure overhead low for a founder-run product",
            "Years of progressive modernization, then a full rewrite in TypeScript and Tailwind CSS in 2026, in line with my other TypeScript projects",
      "A Cloudflare Worker fronting Cloudinary for media, keeping image handling off the Firebase bill",
    ],
    tech: [
      "Next.js",
      "React",
      "Firebase",
      "TypeScript",
      "Tailwind CSS",
      "Vitest",
      "Playwright",
      "Cloudflare Workers",
      "Cloudinary",
    ],
    links: [{ label: "Live product", url: "https://unicorn.edgarasneverdauskas.com" }],
    featured: true,
  },
  {
    slug: "bitcoin-analytics",
    name: "Bitcoin Analytics",
    logo: "/logos/bitcoin-analytics.svg",
    role: "Independent Product Engineer",
    started: "2025",
    summary:
      "A Bitcoin market and portfolio analytics dashboard: price, returns, volatility, drawdowns, moving averages and market mood, alongside multichain wrapped-Bitcoin wallet balances across Ethereum, Base and BSC.",
    problem:
      "Reading Bitcoin exposure properly means holding two things at once: what the market is doing, and what you actually hold. Public market APIs rate-limit and go down, and wrapped-Bitcoin holdings sit behind a different token contract on every chain. This pulls both into one view that degrades instead of breaking.",
    ownership: [
      "Product direction, architecture and implementation decisions",
      "Market data integration with Coinbase/Kraken fallback, per-source backoff and a short-lived local price cache",
      "An analytics layer: returns, volatility, drawdowns, moving averages, price bands, a returns heatmap and volume, over 1D/1W/1M ranges",
      "Fear & Greed market mood, plus portfolio holdings, risk and cost-basis tracking held entirely in the browser",
      "Multichain wallet connectivity and wrapped-Bitcoin balance aggregation (Ethereum WBTC, Base WBTC, BSC BTCB)",
      "Code review, debugging, integration testing and final quality — using AI tools as an implementation accelerator throughout",
    ],
    challenges: [
      "Staying inside public API rate limits without the dashboard going blank — a failing source is backed off rather than retried",
      "Keeping a dozen chart cards readable on a phone without cutting the data they exist to show",
      "Aggregating wrapped-Bitcoin balances consistently across chains with different token contracts and decimals",
      "Structuring an AI-assisted build so generated code still met production standards after review",
    ],
    decisions: [
      "React + TypeScript + Vite for a fast, dependency-light client-side dashboard",
      "A provider-fallback pattern for market data rather than a single point of failure, with per-source backoff so an outage degrades one card instead of the page",
      "Cost basis and preferences in localStorage — the dashboard has no accounts and no backend to hold anyone's positions",
      "Modals loaded on open rather than on arrival, keeping the first paint small",
      "Deployed via GitHub Actions to a dedicated custom subdomain",
    ],
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "wagmi",
      "viem",
      "Recharts",
      "TanStack Query",
      "GitHub Actions",
    ],
    links: [
      { label: "Live product", url: "https://bitcoin.edgarasneverdauskas.com" },
      { label: "Source", url: "https://github.com/Evirtual/bitcoin-analytics" },
    ],
    note: "Built with a heavily AI-assisted engineering workflow — product direction, architecture, review and final quality were mine throughout.",
    featured: true,
  },
  {
    slug: "social-blockchain-network",
    name: "Social Blockchain Network",
    logo: "/logos/social-blockchain-network.svg",
    role: "Independent Product Engineer",
    started: "2025",
    summary:
      "A social product where every write is a signed transaction: posts are minted as NFTs, and likes, comments, saves, follows and tips all settle on chain, running across three testnets at once.",
    problem:
      "Exploring what a social feed looks like when posts, reactions and tipping are on-chain primitives instead of rows in a database — including what that does to identity, ownership and creator payouts.",
    ownership: [
      "Product concept, architecture and implementation end to end",
      "The SocialPosts Solidity contract and its test suite, written with Hardhat and OpenZeppelin",
      "Wallet-based identity and on-chain post minting",
      "Wallet-signed likes, comments, saves and follows, plus direct creator tipping and withdrawal",
      "In-browser media preparation before upload — image cropping and ffmpeg.wasm video trimming",
      "IPFS media storage via Pinata, and subgraph-driven application data",
    ],
    challenges: [
      "Designing a feed UX where every write (post, like, comment, tip) is a signed on-chain transaction with real latency",
      "Indexing on-chain activity into a readable feed via subgraphs instead of a traditional database",
      "Keeping the feed usable when an indexer lags or goes down, without a database to fall back on",
      "Running the same application logic consistently across three separate testnets",
    ],
    decisions: [
      "Posts as NFTs and reactions as signed on-chain interactions, rather than bolting a wallet onto a conventional backend",
      "IPFS for media so post content isn't dependent on centralized storage",
      "Subgraph reads with a per-chain fallback to raw event logs over RPC, so one indexer outage degrades the feed instead of emptying it",
      "Deployed to Base Sepolia, Ethereum Sepolia and BSC Testnet as a multi-chain testbed before any mainnet decision",
    ],
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "Solidity / Hardhat",
      "ethers",
      "NFTs",
      "Subgraphs",
      "IPFS",
      "ffmpeg.wasm",
      "Multi-chain",
    ],
    links: [
      { label: "Live testnet product", url: "https://social.edgarasneverdauskas.com" },
      {
        label: "Source",
        url: "https://github.com/Evirtual/social-blockchain-network",
      },
    ],
    note: "Runs on public testnets (Base Sepolia, Ethereum Sepolia, BSC Testnet) — no real funds involved.",
    featured: true,
  },
];

// The history is three chapters, not seven jobs: agency frontend, then DeFi
// frontend for two protocols at once, then my own products. Concurrent roles
// sit inside a chapter as sub-entries, so overlap reads as structure rather
// than as five jobs held at the same time.
export type ExperienceRole = {
  org: string;
  location: string;
  period: string;
  description: string;
};

export type ExperienceChapter = {
  title: string;
  period: string;
  location: string;
  summary: string;
  // Concurrent or successive roles inside the chapter.
  roles?: ExperienceRole[];
  // Project slugs, rendered as links to the case studies.
  products?: string[];
};

export const experience: ExperienceChapter[] = [
  {
    title: "Independent Product Engineer",
    period: "2025 — Present",
    location: "Remote",
    summary:
      "Building and shipping my own products across AI, data, Web3 and consumer technology — product direction, architecture, implementation, testing and deployment, with OpenAI Codex and Claude Code as accelerators and the decisions, review and final quality my own.",
    products: [
      "css-3d-lab",
      "jarvis",
      "arcade",
      "timeline",
      "ampuno",
      "self-aware-writing",
      "atunicorn",
      "bitcoin-analytics",
      "social-blockchain-network",
    ],
  },
  {
    title: "Frontend Engineer · Web3 / DeFi",
    period: "2022 — 2026",
    location: "Cambodia · Remote",
    summary:
      "Frontend for two live protocols, within existing teams that owned the contracts and backend. Both products remain live; the build work is complete and I step in only when a bug needs fixing.",
    roles: [
      {
        org: "Fetch Oracle",
        location: "Cambodia · Remote",
        period: "2023 — 2026",
        description:
          "Principal frontend contributor to the protocol's dashboard — oracle reporting, staking and reporting APR, disputes, voting and rewards against live on-chain data. Testnet and configuration migrations, developer-facing integration material and production debugging.",
      },
      {
        org: "LiquidLoans",
        location: "Cambodia · Remote",
        period: "2022 — 2026",
        description:
          "React and TypeScript interfaces for a DeFi lending protocol — borrowing, Stability Pool, staking, farming, redemptions and liquidations, with wallet integration, ERC-20 balances and transaction-state handling over wagmi, ethers and subgraph-backed GraphQL. Deployed across several networks, including PulseChain.",
      },
    ],
  },
  {
    title: "Frontend Developer",
    period: "2015 — 2022",
    location: "United Kingdom · Cambodia",
    summary:
      "Agency and in-house frontend work, taken from design handoff through to production.",
    roles: [
      {
        org: "Clik",
        location: "Cambodia",
        period: "2021 — 2022",
        description:
          "Brought in on the design side before moving into frontend development — React, JavaScript and HTML/CSS, building and maintaining responsive product interfaces.",
      },
      {
        org: "Brave Agency, Zazzle Media, e4education",
        location: "United Kingdom",
        period: "2015 — 2021",
        description:
          "JavaScript and HTML/CSS, plus WordPress and PHP builds for client websites and web platforms.",
      },
    ],
  },
];

export type ExpertiseGroup = {
  title: string;
  items: string[];
};

export const expertise: ExpertiseGroup[] = [
  {
    title: "Frontend",
    items: [
      "React",
      "Next.js",
      "Astro",
      "TypeScript",
      "JavaScript",
      "Vite",
      "Vue",
      "HTML",
      "CSS / Sass",
      "Responsive design",
      "Component architecture",
    ],
  },
  {
    title: "Web3 / DeFi",
    items: [
      "ethers",
      "wagmi",
      "Wallet integrations",
      "ERC-20",
      "DeFi flows",
      "GraphQL",
      "Apollo",
      "Subgraphs",
      "On-chain data",
      "Oracle workflows",
    ],
  },
  {
    title: "AI / Product",
    items: [
      "OpenAI Codex",
      "Claude Code",
      "OpenAI APIs",
      "Vision workflows",
      "AI-assisted engineering",
      "Rapid prototyping",
      "Product development",
    ],
  },
  {
    title: "Quality / Delivery",
    items: [
      "Vitest",
      "Jest",
      "Playwright",
      "Git",
      "GitHub Actions",
      "REST APIs",
      "Debugging",
      "SEO / metadata",
      "GA4",
      "Firebase",
      "Cloudflare / Wrangler",
      "GitHub Pages",
    ],
  },
];
