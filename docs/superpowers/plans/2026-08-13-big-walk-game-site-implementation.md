# Big Walk Game Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a source-backed, locally verified 20-page Big Walk guide site for `https://bigwalkbase.space` by reusing the approved game-site template foundation.

**Architecture:** Keep the template's JSON-driven Vinext/React architecture: `content/site.json` owns site identity, `content/pages.json` owns the approved keyword pages, and generic components render metadata, structured data, evidence, FAQs, and internal links. Add only the minimum evidence-status and trust-page support required by the approved design; do not introduce a CMS, database, or speculative abstraction.

**Tech Stack:** Vinext 1 beta, React 19, TypeScript 5.9, Vite 8, Node 22+, JSON content, Node test runner, ESLint, Vercel Build Output API.

## Global Constraints

- Production origin is exactly `https://bigwalkbase.space` with no trailing slash.
- Site name is `Big Walk Base`; game name is `Big Walk`; content language is English using US English wording.
- Preserve exactly 20 keyword-matrix canonical pages: one homepage plus 19 inner pages.
- Official sources are required for platform, release, price, player count, crossplay, matchmaking, subscriptions, system requirements, and patch claims.
- Established editorial sources may supplement official facts; community sources must be labeled and corroborated when possible.
- Never infer a puzzle step, price, location, platform, compatibility claim, or patch state.
- If evidence is insufficient, show the limitation and exclude the page from indexing rather than fabricate an answer.
- Do not hotlink or copy competitor images. Use only licensed, official-with-permission, user-provided, public-domain, or generated assets with attribution metadata.
- GA4 and Clarity IDs remain optional environment variables; do not hard-code IDs.
- Do not deploy, change DNS, create analytics properties, or claim external verification.
- Follow YAGNI, KISS, precise naming, and fail-fast validation.

## File Structure

- `content/site.json`: Big Walk Base identity, origin, navigation, hero, legal notice, and indexing flag.
- `content/pages.json`: exactly 20 approved keyword pages and their source-backed content.
- `content/source-inventory.md`: source ledger organized by evidence tier and page coverage.
- `lib/content.ts`: page/source types and lookup functions.
- `lib/site.ts`: typed site configuration and origin validation.
- `app/page.tsx`: homepage rendering and site-level VideoGame/WebSite schema.
- `app/[...slug]/page.tsx`: metadata and rendering for the 19 inner keyword pages.
- `app/about/page.tsx`, `app/contact/page.tsx`, `app/privacy/page.tsx`, `app/terms/page.tsx`: non-keyword trust pages.
- `components/article-page.tsx`: direct answer, evidence status, sections, FAQs, sources, and related links.
- `components/site-header.tsx`, `components/site-footer.tsx`: Big Walk navigation and trust links.
- `app/globals.css`: exploration-notebook visual identity and responsive styling.
- `public/favicon.svg`, `public/og.svg`: original Big Walk Base brand assets.
- `public/llms.txt`: concise crawler-readable site map and source policy.
- `scripts/check-content.mjs`: fail-fast page, evidence, source, and internal-link validation.
- `tests/*.test.mjs`: domain, content matrix, analytics, rendering, trust, and Vercel tests.

---

### Task 1: Scaffold the Reusable Foundation and Lock the Domain

**Files:**
- Copy: `D:\AI\Aion 2 热词\game-site-template\*` into `D:\AI\游戏站\big walk game\`
- Preserve: `关键词.md`, `关键词需求对照表.md`, `页面矩阵.md`, `docs\superpowers\**`
- Modify: `package.json`
- Modify: `content/site.json`
- Test: `tests/content-contract.test.mjs`

**Interfaces:**
- Consumes: approved design and template files.
- Produces: installable Vinext project with `siteConfig.siteUrl === "https://bigwalkbase.space"`.

- [ ] **Step 1: Add a failing domain and identity test**

Add assertions to `tests/content-contract.test.mjs`:

```js
assert.equal(site.siteName, "Big Walk Base");
assert.equal(site.gameName, "Big Walk");
assert.equal(site.siteUrl, "https://bigwalkbase.space");
assert.equal(site.indexingEnabled, false);
```

- [ ] **Step 2: Run the focused test and verify it fails**

Run: `npm test -- --test-name-pattern="template identity"`  
Expected: FAIL because the copied template still contains RealmBase/example.com.

- [ ] **Step 3: Replace the template identity**

Set `package.json.name` to `big-walk-base` and replace `content/site.json` with Big Walk Base identity, three navigation hubs (`/puzzles/`, `/multiplayer/`, `/platforms/`), featured guide paths, official site link, accurate independent-site notice, and `indexingEnabled: false`.

- [ ] **Step 4: Run the focused test**

Run: `npm test -- --test-name-pattern="template identity"`  
Expected: PASS.

- [ ] **Step 5: Record the checkpoint**

If a Git repository exists, commit with `chore: scaffold Big Walk Base site`; otherwise record the completed task in this plan without initializing or publishing a repository.

### Task 2: Add Evidence-Aware Content Validation

**Files:**
- Modify: `lib/content.ts`
- Modify: `components/article-page.tsx`
- Modify: `scripts/check-content.mjs`
- Modify: `tests/content-contract.test.mjs`
- Create: `tests/evidence-contract.test.mjs`

**Interfaces:**
- Consumes: page JSON records.
- Produces: `PageContent.reviewedAt`, `PageContent.evidenceStatus`, and typed `Source.tier`/`Source.kind` fields rendered visibly and validated.

- [ ] **Step 1: Write failing evidence-contract tests**

Test that every page has an ISO `reviewedAt`, evidence status in `verified | partial | pending`, and sources shaped as:

```ts
type Source = {
  title: string;
  url: string;
  tier: 1 | 2 | 3;
  kind: "official" | "editorial" | "community";
};
```

Require `verified` pages to have at least one Tier 1 source. Require pages with Tier 3 sources to include visible wording that distinguishes community evidence.

- [ ] **Step 2: Run tests and verify failure**

Run: `npm test -- --test-name-pattern="evidence"`  
Expected: FAIL because the template schema lacks evidence fields.

- [ ] **Step 3: Implement the minimal schema and renderer**

Extend `lib/content.ts`, show `Evidence: Verified/Partial/Pending` and `Reviewed <date>` in `ArticlePage`, and label source links as Official, Editorial, or Community.

- [ ] **Step 4: Add fail-fast checks**

Update `scripts/check-content.mjs` to reject missing review dates, invalid evidence values, untyped sources, `http://` URLs, `example.com`, placeholder titles, broken internal paths, and a page count other than exactly 20 total records.

- [ ] **Step 5: Run the focused tests**

Run: `npm test -- --test-name-pattern="evidence|keyword matrix"`  
Expected: PASS once test fixtures/content use the new schema.

### Task 3: Build the Source Inventory

**Files:**
- Create: `content/source-inventory.md`
- Create: `content/research-notes/platforms.md`
- Create: `content/research-notes/multiplayer.md`
- Create: `content/research-notes/puzzles.md`
- Create: `content/research-notes/items-and-achievements.md`

**Interfaces:**
- Consumes: 20 rows from `页面矩阵.md`.
- Produces: a page-by-page evidence ledger containing claim, source title, URL, source tier, publication/update date where available, access date `2026-08-13`, and confidence/limitations.

- [ ] **Step 1: Research official identity, platform, and multiplayer facts**

Use House House, Panic Games FAQ/support, Steam, PlayStation, and Nintendo. Record exact facts for supported platforms, release date, player range, crossplay, matchmaking, host/save behavior, chat, and system requirements.

- [ ] **Step 2: Research current store and price facts**

Open current official store pages. Record currency, region, timestamp, subscription caveats, and availability. Do not convert currencies or claim a universal price.

- [ ] **Step 3: Research puzzle and map facts**

Use official material where present, then established editorial walkthroughs, then reproducible community evidence. For each solution, record whether it is independently corroborated and which steps remain unverified.

- [ ] **Step 4: Research items, purple pieces, and achievements**

Use platform achievement lists and reproducible guides. Do not state counts, locations, or rewards without a visible source.

- [ ] **Step 5: Resolve `big walk key` intent**

Inspect the current search results. If activation-key intent dominates, retain `/platforms/key/` and cover official purchase safety. If an in-game key dominates, change the page to an item/guide path and update the matrix, navigation parent, and related links before writing.

- [ ] **Step 6: Mark evidence gaps**

Every unresolved claim must be explicitly listed. A page without enough evidence gets `evidenceStatus: "pending"` and is excluded from the sitemap until resolved.

### Task 4: Write the 20-Page Content Dataset

**Files:**
- Replace: `content/pages.json`
- Modify: `tests/content-contract.test.mjs`
- Modify: `tests/evidence-contract.test.mjs`

**Interfaces:**
- Consumes: `content/source-inventory.md` and approved matrix.
- Produces: exactly 20 `PageContent` records with unique keywords, routes, titles, descriptions, direct answers, sections, FAQs, sources, and related paths.

- [ ] **Step 1: Write a failing approved-route test**

Assert that the route set exactly equals the 20 paths in `页面矩阵.md`, including `/`, three hubs, and 16 detail pages.

- [ ] **Step 2: Run the route test and verify failure**

Run: `npm test -- --test-name-pattern="approved Big Walk route set"`  
Expected: FAIL against template demonstration routes.

- [ ] **Step 3: Write official-fact pages**

Create homepage, multiplayer hub/details, platform hub/details, price, Steam, and key-intent page using only recorded sources. Start each page with the direct answer to its matrix question.

- [ ] **Step 4: Write puzzle and guide pages**

Create puzzle hub, 4166/1899, train, purple pieces, map, backpack, and trophies. Use spoiler-light hints before complete solutions, and label Tier 3 statements as community-tested.

- [ ] **Step 5: Connect internal links**

Ensure every detail page links to its parent and at least two relevant next pages; the homepage links all hubs and high-value guides.

- [ ] **Step 6: Run content validation**

Run: `npm run check:content`  
Expected: `Validated 19 keyword pages with 0 broken internal links.` and confirmation of 20 total canonical records.

### Task 5: Add Trust Pages and Machine-Readable Discovery

**Files:**
- Create: `app/about/page.tsx`
- Create: `app/contact/page.tsx`
- Create: `app/privacy/page.tsx`
- Create: `app/terms/page.tsx`
- Create: `public/llms.txt`
- Modify: `components/site-footer.tsx`
- Modify: `app/sitemap.ts`
- Create: `tests/trust-pages.test.mjs`

**Interfaces:**
- Consumes: `siteConfig` and approved editorial policy.
- Produces: four non-keyword trust routes linked from the footer and a concise `llms.txt`.

- [ ] **Step 1: Write failing trust-link tests**

Assert that footer source contains links to `/about/`, `/contact/`, `/privacy/`, and `/terms/`, and that each route file exists.

- [ ] **Step 2: Run tests and verify failure**

Run: `npm test -- --test-name-pattern="trust pages"`  
Expected: FAIL because routes do not exist.

- [ ] **Step 3: Implement concise trust pages**

About explains independence and sourcing. Contact provides a non-invented contact method only if configured; otherwise it states that a public contact channel will be added before indexing. Privacy explains GA4/Clarity conditional loading. Terms cover informational use, trademarks, outbound links, and no affiliation.

- [ ] **Step 4: Implement `llms.txt` and sitemap rules**

List the site purpose, canonical origin, hubs, source policy, and sitemap. Include trust pages in sitemap only when they are complete; exclude any content page whose evidence status is `pending`.

- [ ] **Step 5: Run trust and sitemap tests**

Run: `npm test -- --test-name-pattern="trust pages|sitemap"`  
Expected: PASS.

### Task 6: Apply Big Walk Base Visual Identity and Accessible Assets

**Files:**
- Modify: `app/globals.css`
- Modify: `app/page.tsx`
- Modify: `components/topic-card.tsx`
- Modify: `components/site-header.tsx`
- Replace: `public/favicon.svg`
- Replace: `public/og.svg`
- Create or Modify: `content/assets.json`
- Test: `tests/generic-rendering.test.mjs`

**Interfaces:**
- Consumes: brand and asset direction from the design.
- Produces: responsive trail/map field-note appearance with original assets and complete alt/credit metadata.

- [ ] **Step 1: Write failing brand and accessibility tests**

Assert no RealmBase/Aion/example identity remains, every configured image has non-empty `alt`, numeric `width`/`height`, source URL, and credit, and the OG image alt contains `Big Walk Base`.

- [ ] **Step 2: Run tests and verify failure**

Run: `npm test -- --test-name-pattern="rendering|asset"`  
Expected: FAIL against template assets and styles.

- [ ] **Step 3: Implement the visual system**

Use warm paper/sand, dark trail ink, moss/marker accents, map grids, coordinate labels, and accessible contrast. Keep animations minimal and respect reduced motion.

- [ ] **Step 4: Replace brand assets**

Create original SVG favicon and OG artwork using `BW`, route lines, and coordinate marks. Do not use official character art or competitor assets.

- [ ] **Step 5: Run rendering tests and lint**

Run: `npm test -- --test-name-pattern="rendering|asset"` then `npm run lint`  
Expected: PASS with no accessibility lint errors.

### Task 7: Verify Analytics, SEO, Build, and Local Routes

**Files:**
- Verify: `.env.example`
- Verify: `lib/analytics.ts`
- Verify: `components/analytics-scripts.tsx`
- Verify: `app/layout.tsx`
- Verify: `app/robots.ts`
- Verify: `app/sitemap.ts`
- Verify: `vercel.json`
- Modify as needed: `tests/analytics-config.test.mjs`, `tests/vercel-build.test.mjs`, `tests/vercel-deployment.test.mjs`
- Create: `BUILD-REPORT.md`

**Interfaces:**
- Consumes: completed project.
- Produces: reproducible local and Vercel build evidence without deployment.

- [ ] **Step 1: Install dependencies**

Run: `npm install`  
Expected: successful install using Node 22.13 or newer.

- [ ] **Step 2: Run all static checks**

Run in order:

```text
npm run check:content
npm test
npm run lint
npm run build:vercel
```

Expected: all commands exit 0. The build emits `.vercel/output`.

- [ ] **Step 3: Run local route smoke tests**

Start the local server and verify `/`, `/puzzles/`, `/puzzles/4166-1899/`, `/multiplayer/`, `/platforms/`, `/about/`, `/robots.txt`, `/sitemap.xml`, and an unknown URL. Expected: intended routes return 200, unknown route returns 404, canonical origin is `https://bigwalkbase.space`, and no analytics script appears when environment IDs are blank.

- [ ] **Step 4: Verify configured analytics behavior**

Run tests using valid synthetic IDs. Expected: exactly one GA loader/config pair and one Clarity script. Invalid non-empty IDs must fail with the variable name and value.

- [ ] **Step 5: Write the build report**

Record each item as `passed`, `failed`, `configured-not-verified`, or `not-requested`: keyword contract, matrix, sources, image rights, content check, tests, lint, Vercel build, local routes, domain/HTTPS, GA4, GSC, Clarity, and sitemap submission.

- [ ] **Step 6: Final sensitive-data and placeholder scan**

Run:

```powershell
rg -n "example\.com|RealmBase|Example Realm|Aion|TODO|TBD|FIXME|G-[A-Z0-9]{6,}|clarity\.ms/tag/[a-z0-9]" .
```

Expected: no template identity, unfinished markers, or hard-coded analytics IDs in project-owned content.

## Execution Order

Execute Tasks 1–7 inline in this session. Research may use parallel web lookups, but semantic content decisions remain manual. Stop a page at `pending` evidence rather than weaken the source standard.
