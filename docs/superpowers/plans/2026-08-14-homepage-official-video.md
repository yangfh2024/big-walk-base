# Homepage Official Gameplay Video Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a near-top homepage section that previews and plays Big Walk’s official Gameplay Overview without loading YouTube before user interaction.

**Architecture:** A focused client component owns the poster-to-iframe state transition. The server-rendered homepage supplies verified video copy, the official YouTube ID and fallback URL, plus an existing press-kit poster asset. Source-contract tests protect the official URL, privacy-enhanced embed, accessible controls, and section placement.

**Tech Stack:** React 19, TypeScript, Next-compatible Vinext runtime, Next Image, Node test runner, CSS

## Global Constraints

- Use official **Gameplay Overview** (3:50), YouTube ID `G0ez7AP4-GM`.
- Load `https://www.youtube-nocookie.com/embed/G0ez7AP4-GM?autoplay=1&rel=0` only after a user clicks play.
- Keep `https://youtu.be/G0ez7AP4-GM` visible as the fallback link.
- Reuse `/images/official/big-walk-walkie-talkies.webp`; do not hotlink a remote thumbnail.
- Add no runtime package dependency and no generic video abstraction.
- Preserve a 16:9 frame, visible source credit, keyboard operation and mobile responsiveness.
- Do not add view counts, ratings or unverified video metadata.

---

## File Structure

- Create `components/official-gameplay-video.tsx`: render the official video section and own only the click-to-load state.
- Create `tests/home-video.test.mjs`: verify source identity, privacy URL, accessibility text and homepage placement.
- Modify `app/page.tsx`: obtain the existing poster asset and pass the verified video configuration to the component.
- Modify `app/globals.css`: style the section, 16:9 player, play control and responsive layout.
- Modify `scripts/run-tests.mjs`: register the new contract test in the existing test suite.

### Task 1: Lock the official video contract with a failing test

**Files:**
- Create: `tests/home-video.test.mjs`

**Interfaces:**
- Consumes: `app/page.tsx` and the future `components/official-gameplay-video.tsx` as UTF-8 source.
- Produces: contract tests for `OfficialGameplayVideo`, `G0ez7AP4-GM`, `youtube-nocookie.com`, the fallback URL, accessible play text and section placement.

- [ ] **Step 1: Write the failing test**

```js
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const homepageSource = await readFile(
  new URL("../app/page.tsx", import.meta.url),
  "utf8",
);
const playerSource = await readFile(
  new URL("../components/official-gameplay-video.tsx", import.meta.url),
  "utf8",
);

test("homepage uses the official privacy-enhanced gameplay video", () => {
  assert.match(homepageSource, /G0ez7AP4-GM/);
  assert.match(homepageSource, /https:\/\/youtu\.be\/G0ez7AP4-GM/);
  assert.match(playerSource, /https:\/\/www\.youtube-nocookie\.com\/embed\//);
  assert.match(playerSource, /autoplay=1&rel=0/);
  assert.match(playerSource, /Play the official Big Walk gameplay overview/);
  assert.match(playerSource, /allowFullScreen/);
});

test("official gameplay section sits before the answer centers", () => {
  const signalBandIndex = homepageSource.indexOf('className="signal-band"');
  const videoIndex = homepageSource.indexOf("<OfficialGameplayVideo");
  const answerCenterIndex = homepageSource.indexOf("Find your answer");

  assert.ok(signalBandIndex >= 0, "signal band must exist");
  assert.ok(videoIndex > signalBandIndex, "video must follow the signal band");
  assert.ok(answerCenterIndex > videoIndex, "video must precede the answer centers");
});
```

- [ ] **Step 2: Run the test and verify it fails**

Run:

```powershell
node --test tests/home-video.test.mjs
```

Expected: FAIL with `ENOENT` for `components/official-gameplay-video.tsx`.

### Task 2: Implement the click-to-load video section

**Files:**
- Create: `components/official-gameplay-video.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes: `VisualAsset` from `lib/assets.ts` and a serializable `poster` returned by `getAsset(path)`.
- Produces: `OfficialGameplayVideo(props: OfficialGameplayVideoProps)`.

- [ ] **Step 1: Create the focused client component**

```tsx
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { VisualAsset } from "@/lib/assets";

type OfficialGameplayVideoProps = {
  eyebrow: string;
  title: string;
  description: string;
  videoId: string;
  videoTitle: string;
  duration: string;
  youtubeUrl: string;
  poster: VisualAsset;
};

function requireOfficialVideoId(videoId: string) {
  if (!/^[A-Za-z0-9_-]{11}$/.test(videoId)) {
    throw new Error(`Invalid official YouTube video ID: ${videoId}`);
  }
  return videoId;
}

export function OfficialGameplayVideo({
  eyebrow,
  title,
  description,
  videoId,
  videoTitle,
  duration,
  youtubeUrl,
  poster,
}: OfficialGameplayVideoProps) {
  const validatedVideoId = requireOfficialVideoId(videoId);
  const [isPlaying, setIsPlaying] = useState(false);
  const playerRef = useRef<HTMLIFrameElement>(null);
  const embedUrl = `https://www.youtube-nocookie.com/embed/${validatedVideoId}?autoplay=1&rel=0`;

  useEffect(() => {
    if (isPlaying) playerRef.current?.focus();
  }, [isPlaying]);

  return (
    <section className="official-video" aria-labelledby="official-gameplay-title">
      <div className="shell official-video-grid">
        <div className="official-video-copy">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id="official-gameplay-title">{title}</h2>
          <p>{description}</p>
          <a href={youtubeUrl} target="_blank" rel="noreferrer">
            Watch on YouTube ↗
          </a>
        </div>
        <figure className="official-video-figure">
          <div className="official-video-frame">
            {isPlaying ? (
              <iframe
                ref={playerRef}
                src={embedUrl}
                title={videoTitle}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <>
                <Image
                  src={poster.path}
                  width={poster.width}
                  height={poster.height}
                  alt={poster.alt}
                  sizes="(max-width: 960px) 100vw, 700px"
                />
                <button
                  className="official-video-play"
                  type="button"
                  aria-label="Play the official Big Walk gameplay overview"
                  onClick={() => setIsPlaying(true)}
                >
                  <span aria-hidden="true">▶</span>
                  <strong>Play official overview</strong>
                  <small>{duration}</small>
                </button>
              </>
            )}
          </div>
          <figcaption>
            {poster.credit} · <a href={poster.sourceUrl} target="_blank" rel="noreferrer">Source</a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add the verified homepage integration**

Add these imports to `app/page.tsx`:

```tsx
import { OfficialGameplayVideo } from "@/components/official-gameplay-video";
import { getAsset } from "@/lib/assets";
```

Inside `Home`, after `contentPageCount`, add:

```tsx
const officialGameplayPoster = getAsset(
  "/images/official/big-walk-walkie-talkies.webp",
);
```

Immediately after the closing `</section>` of `.signal-band`, add:

```tsx
<OfficialGameplayVideo
  eyebrow="Official gameplay overview"
  title="See what a Big Walk actually feels like"
  description="Watch the official overview to see cooperative exploration, communication tools and puzzle solving in action."
  videoId="G0ez7AP4-GM"
  videoTitle="Big Walk official gameplay overview"
  duration="3:50"
  youtubeUrl="https://youtu.be/G0ez7AP4-GM"
  poster={officialGameplayPoster}
/>
```

- [ ] **Step 3: Run the focused test and verify the remaining failures**

Run:

```powershell
node --test tests/home-video.test.mjs
```

Expected: PASS for both tests.

### Task 3: Style the desktop and mobile experience

**Files:**
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: class names emitted by `OfficialGameplayVideo`.
- Produces: a stable 16:9 player, visible play control, two-column desktop layout and one-column mobile layout.

- [ ] **Step 1: Add the base section styles after `.signal-grid` styles**

```css
.official-video {
  padding: 88px 0;
  background: var(--ink);
  color: var(--surface);
  border-bottom: 1px solid var(--line-strong);
}

.official-video-grid {
  display: grid;
  grid-template-columns: minmax(240px, 0.72fr) minmax(0, 1.28fr);
  align-items: center;
  gap: clamp(38px, 6vw, 82px);
}

.official-video-copy h2 {
  max-width: 520px;
  margin: 12px 0 18px;
  font-size: clamp(34px, 4.5vw, 62px);
  line-height: 0.98;
  letter-spacing: -0.055em;
}

.official-video-copy > p:last-of-type {
  max-width: 470px;
  color: var(--night-soft);
  line-height: 1.7;
}

.official-video-copy a,
.official-video-figure figcaption a {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.official-video-figure {
  margin: 0;
}

.official-video-frame {
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border: 8px solid var(--surface);
  border-radius: 20px;
  background: #101913;
  box-shadow: 0 28px 64px rgba(0, 0, 0, 0.28);
}

.official-video-frame img,
.official-video-frame iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
  object-fit: cover;
}

.official-video-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(180deg, transparent 52%, rgba(13, 24, 17, 0.5));
}

.official-video-frame:has(iframe)::after {
  display: none;
}

.official-video-play {
  position: absolute;
  z-index: 1;
  left: 24px;
  bottom: 24px;
  display: grid;
  grid-template-columns: 48px auto;
  align-items: center;
  column-gap: 13px;
  min-height: 68px;
  padding: 10px 18px 10px 10px;
  border: 0;
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink);
  cursor: pointer;
  text-align: left;
  box-shadow: 0 12px 34px rgba(0, 0, 0, 0.26);
}

.official-video-play > span {
  grid-row: 1 / 3;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--accent);
  color: white;
}

.official-video-play strong,
.official-video-play small {
  grid-column: 2;
}

.official-video-play small,
.official-video-figure figcaption {
  color: var(--night-soft);
  font: 600 10px/1.4 var(--font-geist-mono), monospace;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.official-video-play small {
  color: var(--dim);
}

.official-video-play:focus-visible {
  outline: 3px solid #ffffff;
  outline-offset: 5px;
}

.official-video-figure figcaption {
  margin-top: 10px;
  text-align: right;
}
```

- [ ] **Step 2: Add the responsive rules inside `@media (max-width: 960px)`**

```css
.official-video-grid {
  grid-template-columns: 1fr;
}

.official-video-copy h2,
.official-video-copy > p:last-of-type {
  max-width: 760px;
}
```

- [ ] **Step 3: Add the small-screen rules inside `@media (max-width: 760px)`**

```css
.official-video {
  padding: 68px 0;
}

.official-video-frame {
  border-width: 5px;
  border-radius: 14px;
}

.official-video-play {
  left: 14px;
  bottom: 14px;
  min-height: 56px;
  padding: 7px 13px 7px 7px;
}

.official-video-play > span {
  width: 42px;
  height: 42px;
}
```

- [ ] **Step 4: Run lint**

Run:

```powershell
npm run lint
```

Expected: exit code 0 with no ESLint errors.

### Task 4: Register the test and complete automated verification

**Files:**
- Modify: `scripts/run-tests.mjs`

**Interfaces:**
- Consumes: `tests/home-video.test.mjs`.
- Produces: inclusion of the video contract in every `npm test` run.

- [ ] **Step 1: Register the test**

Add this path to the first `node --test` file list in `scripts/run-tests.mjs`:

```js
"tests/home-video.test.mjs",
```

- [ ] **Step 2: Run content validation**

Run:

```powershell
npm run check:content
```

Expected: `Validated 19 keyword pages with 0 broken internal links.`

- [ ] **Step 3: Run the full tests**

Run:

```powershell
npm test
```

Expected: all Node tests and both analytics build variants pass.

- [ ] **Step 4: Run production lint and build**

Run:

```powershell
npm run lint
npm run build
```

Expected: both commands exit 0.

### Task 5: Verify browser behavior and commit

**Files:**
- Verify: homepage at `http://localhost:3100/`

**Interfaces:**
- Consumes: the locally built application.
- Produces: evidence that the video remains lazy before interaction and works after interaction.

- [ ] **Step 1: Restart the local preview from the latest build**

Run the built Nitro server on port 3100 and verify `/` returns HTTP 200.

- [ ] **Step 2: Verify the unloaded state in the browser**

Check:

- The video section follows `.signal-band` and precedes “Find your answer.”
- The official poster, play control, `3:50`, source credit and fallback link are visible.
- `.official-video iframe` does not exist before clicking play.
- `document.documentElement.scrollWidth <= document.documentElement.clientWidth`.

- [ ] **Step 3: Click play and verify the loaded state**

Check:

- `.official-video iframe` exists.
- Its `src` starts with `https://www.youtube-nocookie.com/embed/G0ez7AP4-GM`.
- The iframe retains the 16:9 frame and the rest of the page does not shift horizontally.

- [ ] **Step 4: Verify a mobile-sized viewport**

At a viewport width near 390px, confirm the layout becomes one column, the play button remains fully visible and there is no horizontal overflow.

- [ ] **Step 5: Commit the implementation**

```powershell
git add app/page.tsx app/globals.css components/official-gameplay-video.tsx scripts/run-tests.mjs tests/home-video.test.mjs
git commit -m "feat: add official gameplay video"
```

Expected: one focused implementation commit after the earlier design and plan documentation commits.
