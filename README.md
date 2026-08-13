# Big Walk Base

Source-backed Big Walk puzzle, multiplayer and platform guide for `https://bigwalkbase.space`.

## Local development

```powershell
npm install
npm run dev
```

## Verification

```powershell
npm run check:content
npm test
npm run lint
npm run build
npm run build:vercel
```

Vercel uses `npm run build:vercel` from `vercel.json`.

## Analytics

GA4 and Clarity are optional and are loaded only when valid environment variables are configured:

```text
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_CLARITY_PROJECT_ID=xxxxxxxxxx
```

Do not commit real analytics IDs. Configure them in the deployment environment.

## Content rules

- `content/pages.json` contains the 20 canonical keyword-matrix pages.
- Every page carries a review date, evidence status and typed sources.
- Community evidence must be labeled in visible copy.
- Pending pages are excluded from the XML sitemap.
