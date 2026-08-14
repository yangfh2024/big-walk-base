# Homepage Official Gameplay Video Design

Date: 2026-08-14

## Goal

Add an official gameplay video section near the top of the Big Walk Base homepage so visitors can understand the game experience without leaving the site. The section should encourage meaningful engagement without slowing the initial page load.

## Source

- Video: **Gameplay Overview** (3:50)
- Official YouTube ID: `G0ez7AP4-GM`
- Official source: `https://bigwalk.game/presskit/`
- YouTube fallback: `https://youtu.be/G0ez7AP4-GM`
- Poster: an existing locally hosted official press-kit screenshot from `content/assets.json`
- Credit: use the existing visible House House and Panic press-kit attribution

No third-party creator footage, invented view counts, ratings, or unverified video metadata will be shown.

## Placement and Content

Place the section immediately after the homepage signal band and before “Find your answer.” This keeps it visible near the top while preserving the existing hero as the primary entry point.

Visible copy:

- Eyebrow: `Official gameplay overview`
- Heading: `See what a Big Walk actually feels like`
- Supporting text: a short explanation that the official overview demonstrates cooperative exploration, communication tools, and puzzle solving.
- Fallback link: `Watch on YouTube`

## Interaction

The initial render shows a responsive 16:9 local poster, an accessible play button, the video duration, and visible source credit. It does not load YouTube resources.

After a user activates the play button:

1. Replace the poster with a responsive iframe in the same container.
2. Load `https://www.youtube-nocookie.com/embed/G0ez7AP4-GM?autoplay=1&rel=0`.
3. Start playback because the action follows an explicit user gesture.
4. Preserve the section dimensions so the page does not jump.

If JavaScript or the embedded player is unavailable, the visible YouTube link remains usable.

## Components and Data Flow

- Add one small client component responsible only for the poster-to-player state change.
- Keep the homepage responsible for section copy and verified video configuration.
- Reuse the existing local image asset and attribution rather than downloading a separate thumbnail.
- Add no package dependency and no generic video abstraction.

## Accessibility and Privacy

- The play control must be a real button with a descriptive accessible name.
- Keyboard activation must work without custom key handlers.
- The iframe must have a descriptive title and allow full-screen playback.
- Focus must remain usable after the player replaces the poster.
- YouTube is loaded only after consent expressed by clicking play, using the privacy-enhanced domain.
- The section must remain readable and operable on narrow screens.

## Performance

- Do not autoplay on page load.
- Do not load a YouTube iframe, script, or remote thumbnail before interaction.
- Use the existing optimized local WebP poster.
- Prevent layout shift with a fixed 16:9 aspect ratio.

## Failure Behavior

- If the local poster asset is missing, the existing asset validation must fail the build.
- If YouTube cannot load, the player area may show the browser error while the external YouTube link remains available.
- Invalid or missing required video configuration should fail during development rather than silently render an empty section.

## Verification

- Content validation confirms the poster asset exists.
- Unit or contract tests confirm the official video ID, privacy-enhanced embed URL, accessible labels, and fallback URL.
- Lint and production build pass.
- Browser testing confirms the iframe is absent before interaction and present after clicking play.
- Browser testing confirms no horizontal overflow on desktop or mobile-sized viewports.
- Existing homepage navigation and screenshots remain intact.

## Acceptance Criteria

The feature is complete when the official gameplay section appears in the approved location, loads no YouTube player before interaction, plays the official Gameplay Overview after a click, retains an external fallback link and visible attribution, works by keyboard, and passes the existing validation, test, lint, build, and browser checks.
