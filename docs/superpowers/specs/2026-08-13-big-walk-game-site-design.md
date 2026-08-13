# Big Walk Game Site Design

Date: 2026-08-13  
Domain: `https://bigwalkbase.space`  
Site name: `Big Walk Base`  
Status: Approved design, pending implementation plan

## 1. Objective

Build a locally testable, deployment-ready English Big Walk guide site from the approved 20-keyword page matrix. The site must answer real player questions with traceable evidence and must never invent game facts, locations, prices, platform support, puzzle steps, or patch status.

The site will reuse the technical foundation from `D:\AI\Aion 2 热词\game-site-template`, including Vinext/React rendering, content validation, environment-based GA4 and Clarity integration, metadata, canonical URLs, robots, sitemap, 404 handling, and the Vercel build pipeline. No Aion 2 identity or content will be reused.

## 2. Scope

The first version contains exactly 20 canonical pages from `页面矩阵.md`:

- Homepage: 1
- Topic hubs: 3
- Platform and purchase pages: 6
- Multiplayer detail pages: 4
- Puzzle detail pages: 3
- High-value guide pages: 3

The content language is English. The initial audience is global English-speaking players, using US English wording where a choice is required.

Excluded from this version:

- User accounts, comments, forums, search, databases, or an admin CMS
- Affiliate checkout, key sales, or direct game downloads
- Unverified interactive map coordinates
- Copied maps, screenshots, videos, or copyrighted guide images
- Deployment, domain DNS changes, GA4 property creation, GSC verification, or Clarity project creation
- Extra pages outside the approved matrix unless a keyword is replaced because its search intent is disproven

## 3. Information Architecture

```text
/                              big walk guide
├─ /puzzles/                    big walk puzzles
│  ├─ /puzzles/4166-1899/       big walk 4166 1899
│  ├─ /puzzles/train/           big walk train
│  └─ /puzzles/purple-pieces/   big walk purple
├─ /multiplayer/                big walk crossplay
│  ├─ /multiplayer/how-many-players/
│  ├─ /multiplayer/solo/
│  ├─ /multiplayer/split-screen/
│  └─ /multiplayer/online-fix/
├─ /platforms/                  big walk pc
│  ├─ /platforms/steam/
│  ├─ /platforms/price/
│  ├─ /platforms/ps5/
│  ├─ /platforms/switch-2/
│  ├─ /platforms/xbox/
│  └─ /platforms/key/
└─ /guides/map/
   /guides/backpack/
   /guides/trophies/
```

Every page has one primary keyword, one user question, one unique H1, one title, one description, and one canonical URL. Each inner page links to its parent and at least two useful next pages. Every page is reachable from the homepage in three clicks or fewer.

## 4. Evidence Model

### Tier 1 — authoritative

Use first whenever available:

- House House / official Big Walk site
- Panic Games support and FAQ
- Steam store and official Steam announcements
- PlayStation Store and PlayStation support
- Nintendo eShop and Nintendo support
- Official patch notes or developer statements

Tier 1 is required for release status, platform availability, player limits, crossplay, matchmaking, pricing, subscriptions, system requirements, patch status, and official game rules.

### Tier 2 — established editorial sources

Use to supplement or independently verify:

- PC Gamer
- IGN
- GameSpot
- GamesRadar+
- Other established publications with named authors, publication dates, and direct experience

Tier 2 may document puzzle solutions, tested behavior, performance, or developer quotations. It does not override newer official information.

### Tier 3 — community evidence

Use only when Tier 1 and Tier 2 do not document a specific gameplay solution:

- Big Walk subreddit posts with reproducible steps
- Steam community discussions
- Achievement communities with verifiable lists
- Videos that visibly demonstrate the claimed route or solution

Community evidence must be labeled as community-tested, corroborated with a second independent source when possible, and never presented as an official rule.

### Evidence failure behavior

- If a current official fact is unavailable, say that it has not been announced or confirmed as of the page review date.
- If a puzzle step cannot be reproduced or corroborated, omit the step rather than infer it.
- If sources conflict, show the conflict, prefer the newer primary source, and record the review date.
- If a page cannot provide a useful direct answer, keep the page out of indexing until evidence is sufficient.

## 5. Content Data Contract

Reuse the template's JSON-driven content model and extend it only where necessary. Each page contains:

- `path`
- `keyword`
- `title`
- `description`
- `section`
- `pageType`
- `status`
- `answer`
- at least three fact cards
- at least two substantive sections
- at least two FAQs
- sources with title and HTTPS URL
- related paths
- evidence review date

Claims that can change by platform, region, price, or patch must state their context in visible copy. Source URLs remain visible on each page.

## 6. Page Content Strategy

### Homepage

Position Big Walk Base as an independent, source-backed guide to puzzles, maps, multiplayer, and platforms. Lead users to the three hubs and the map, backpack, and trophy guides. Do not compete with the official site for brand navigation alone.

### Hubs

- `/puzzles/`: route players to distinct puzzle and progression problems.
- `/multiplayer/`: directly answer crossplay and organize player count, solo, local co-op, and troubleshooting.
- `/platforms/`: directly answer PC/Mac availability and organize store/platform decisions.

### Specific guides

Open with a direct answer. Puzzle pages use progressive disclosure: spoiler-light hint first, then full solution. Platform pages distinguish confirmed availability from absence of an announcement. Troubleshooting pages separate official fixes from community workarounds.

### Ambiguous keyword

`big walk key` is not written until the current Google result page confirms whether the dominant intent is a retail activation key or an in-game key. If the dominant intent is in-game, change its page type, parent, path, and related links before implementation. Do not create two pages for the variants without separate demand evidence.

## 7. Visual and Asset Direction

Reuse the template layout and responsive components, but change the identity from the dark Aion-style field guide to a Big Walk-inspired exploration notebook without copying official artwork.

- Brand name: Big Walk Base
- Mark: `BW`
- Tone: practical, friendly, exploratory
- Visual motifs: trail markers, map grid, coordinates, field notes
- Images: only official assets with permitted reuse, user-provided images, licensed assets, or newly generated decorative graphics
- Every image requires descriptive alt text, dimensions, source URL, and credit
- No hotlinked search thumbnails or copied competitor images

The first build may use generated abstract map/trail artwork if official usage rights are unclear.

## 8. Technical Foundation

Copy the reusable template into the Big Walk working directory while preserving the three planning Markdown files. Configure:

- `siteUrl`: `https://bigwalkbase.space`
- `siteName`: `Big Walk Base`
- `gameName`: `Big Walk`
- locale: `en`
- publisher/developer attribution: House House and Panic, phrased accurately
- indexing disabled until all launch checks pass

Analytics remain environment-driven:

```text
NEXT_PUBLIC_GA_MEASUREMENT_ID=
NEXT_PUBLIC_CLARITY_PROJECT_ID=
```

No analytics ID is hard-coded. GSC uses DNS verification later and does not require a tracking script.

## 9. SEO and Trust Requirements

- One self-referencing canonical per page
- One H1 per page and clean H2/H3 hierarchy
- Unique title and description for every page
- Server-rendered content
- Sitemap includes only intended canonical pages
- Robots declares the sitemap
- Unknown routes return an actual 404
- WebSite, WebPage, VideoGame, Breadcrumb, and FAQ structured data only when supported by visible content
- About, Contact, Privacy, and Terms links must exist before indexing; they are trust pages and are not keyword-target pages
- Footer clearly states that Big Walk Base is an independent fan resource and is not affiliated with House House or Panic
- `llms.txt` may summarize the site and point to canonical pages, but it must not override robots or claim authority

## 10. Validation and Launch Gate

Run:

```text
npm install
npm run check:content
npm test
npm run lint
npm run build:vercel
```

Before enabling indexing, verify:

- 20 matrix rows map to 20 canonical pages
- No duplicate primary keywords, titles, descriptions, or intents
- All internal links resolve
- Every factual page has appropriate evidence
- No placeholder content or example.com source remains
- Domain, legal notice, favicon, and OG image are replaced
- Homepage, one hub, one article, 404, robots, sitemap, and canonical work locally
- GA4 and Clarity integrations are configured but reported as unverified until production traffic is observed
- GSC is reported separately as not configured until DNS verification and sitemap submission occur

## 11. Error Handling

The content checker fails immediately when required fields, source URLs, page counts, unique paths, unique keywords, or related paths are invalid. The build fails on malformed analytics IDs. Unknown content paths return 404. Missing evidence is a content status, not an excuse to fabricate a value.

## 12. Delivery

Deliver a local, build-verified project under `D:\AI\游戏站\big walk game`. Do not deploy or change DNS. The handoff includes:

- Source-backed 20-page site
- Source inventory and evidence status
- Local run instructions
- Build and validation report
- Remaining production tasks for domain, GA4, Clarity, GSC, and deployment
