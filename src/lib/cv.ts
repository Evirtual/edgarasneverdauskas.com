// CV-only prose. Everything factual — name, contact, roles, orgs, dates,
// expertise, product names — comes from content.ts, so the CV and the site
// cannot drift apart the way they did before. Only the longer-form bullets a
// CV wants and the site does not are written out here.
//
// Rendered to public/Edgaras_Neverdauskas_CV.pdf by scripts/generate-cv.mjs.

export const summary = {
  // Shown bold, as the opening claim.
  lead: "Product Engineer with 10+ years of software-development experience spanning product development, UI/UX, modern frontend architecture, Web3/DeFi and AI-enabled products.",
  rest: "Experienced in taking ideas from concept to working product — shaping product direction and user experience while owning technical decisions, implementation and delivery, across both hands-on development and advisory work.",
};

// The CV mirrors the site's three chapters. Chapter bullets are keyed by the
// chapter title and role bullets by the org, so a rename in content.ts
// surfaces here as a missing key rather than silently losing its bullets.
export const chapterBullets: Record<string, string[]> = {
  "Independent Product Engineer": [
    "Build and ship independent software products across AI, data, Web3 and consumer technology, owning architecture, implementation, testing and deployment from concept to working product.",
    "Use OpenAI Codex and Claude Code extensively as engineering accelerators while retaining responsibility for product direction, architecture, review, debugging and final quality.",
  ],
  // The roles carry the detail; the chapter itself only frames them.
  "Frontend Engineer · Web3 / DeFi": [],
  "Frontend Developer": [],
};

export const roleBullets: Record<string, string[]> = {
  "Fetch Oracle": [
    "Principal frontend contributor to the Fetch Oracle dashboard: oracle reporting, staking and reporting APR, disputes, voting, rewards and wallet/account state against live on-chain data.",
    "Testnet and configuration migration work, developer-facing integration material and production debugging; contracts and backend were owned elsewhere.",
  ],
  LiquidLoans: [
    "Built and maintained React/TypeScript DeFi interfaces spanning borrowing, Stability Pool, staking, farming, redemptions and liquidations, with wallet integration, ERC-20 balances and transaction-state handling.",
    "Used wagmi, ethers and GraphQL/subgraphs to power financial dashboards from on-chain data, investigating RPC limits and chain-sync issues; contributed to deployments across multiple networks, including PulseChain. Frontend within an existing team; protocol design, contracts and backend were owned elsewhere.",
  ],
  Clik: [
    "Brought in on the design side before moving into frontend development — React, JavaScript and HTML/CSS, building and maintaining responsive product interfaces.",
  ],
  "Brave Agency, Zazzle Media, e4education": [
    "Agency and in-house frontend work — JavaScript and HTML/CSS, plus WordPress and PHP builds for client websites and web platforms, taken from design handoff through to production.",
  ],
};

// Keyed by `slug` in content.ts `projects`.
export const productBullets: Record<string, string[]> = {
  // Two short bullets per product, each about one printed line: the CV sits
  // at two pages, and the longer versions pushed the seventh product onto a
  // third. With the Arcade (nine products) it fits only with 5pt between
  // products, not 8pt. An empty array would leave a product on the site only.
  "css-3d-lab": [
    "Free, growing gallery of 3D models built with CSS, each live beside a step-by-step explanation and editable copy-paste code.",
    "Vite/TypeScript/Sass; pixel-measured sizing, a Playwright QA pass on every model, share images and videos filmed at build.",
  ],
  jarvis: [
    "Iron Man–style voice assistant with a HUD of the machine's real readings; every subject runs as a thread on a board.",
    "Answered by Gemini or ChatGPT with the user's own key, kept on the device; one back end shared by the PC app and the web version.",
  ],
  arcade: [
    "Seven free-play browser games in one week, from slot and poker to Sudoku and match-3; each an offline PWA, no real money.",
    "Directed Claude Code; a shared kit gates every deploy on engine and in-browser UI tests, so a failed run publishes nothing.",
  ],
  timeline: [
    "Comparative timeline with organisations as rows on a shared quarterly axis: who shipped what in the same quarter.",
    "Weighted events and folded quiet stretches keep a decade readable; every event has a dated source URL a script re-verifies.",
  ],
  ampuno: [
    "Normalizes 231 vehicle models and 1,105 variants from OpenEV Data into one validated schema, with no guessed values.",
    "Next.js static model and trim pages, a zod layer over raw data, Vitest and Playwright on search, filtering and comparison.",
  ],
  "self-aware-writing": [
    "A living book built with its software: an Astro/TypeScript site where a chapter is one Markdown file, with custom remark plugins.",
    "Reader state in localStorage, no accounts or analytics; 75 Playwright tests and a consistency checker that fails CI on contradictions.",
  ],
  atunicorn: [
    "Consumer social product in continuous iteration since 2021: authentication, profiles, posts and media upload.",
    "Years of progressive modernization, then a full TypeScript and Tailwind rewrite in 2026, with unit and browser tests.",
  ],
  "bitcoin-analytics": [
    "React/TypeScript/Vite dashboard for BTC market data: returns, volatility, drawdowns, moving averages, heatmap and Fear & Greed.",
    "Coinbase/Kraken fallback with per-source backoff so an outage degrades one card; wrapped-BTC balances across Ethereum, Base and BSC.",
  ],
  "social-blockchain-network": [
    "Social product where every write is a signed transaction: posts minted as NFTs, likes, comments, follows and tips on chain.",
    "Wrote the SocialPosts Solidity contract and Hardhat tests; in-browser media cropping and ffmpeg.wasm trimming, stored on IPFS.",
  ],
};

export const languages = [
  { name: "Lithuanian", level: "Native" },
  { name: "English", level: "Fluent — full professional proficiency" },
];
