# Big Walk Base build report

Date: 2026-08-13  
Domain: `https://bigwalkbase.space`

| Check | Status | Result |
|---|---|---|
| Keyword contract | passed | Exactly 20 canonical keyword records |
| Page matrix | passed | Homepage plus 19 inner pages; unique paths, titles and keywords |
| Source evidence | passed | Review date, evidence status, source tier and source kind validated |
| Internal links | passed | 0 broken configured links |
| Image rights | passed | Original SVG assets with alt, size, source and credit metadata |
| Content validation | passed | `npm run check:content` |
| Automated tests | passed | Core, analytics-disabled and analytics-enabled suites |
| ESLint | passed | `npm run lint` |
| Node production build | passed | `npm run build` |
| Vercel output build | passed | `npm run build:vercel`; `.vercel/output` generated |
| Local HTTP routes | passed | Core routes 200; unknown route 404 |
| Canonical domain | passed | Configuration and metadata base use `bigwalkbase.space` |
| robots.txt | passed | Indexing enabled and sitemap declared |
| sitemap.xml | passed | 200 response; content plus trust pages |
| GA4 | configured-not-verified | Optional environment integration works with synthetic ID; no production ID supplied |
| Clarity | configured-not-verified | Optional environment integration works with synthetic ID; no production ID supplied |
| GSC | not-requested | No external property or submission changed |
| Deployment and HTTPS | not-requested | Local build only; no deployment performed |

## Evidence limitations

- Train, backpack and purple-piece guides are marked partial because their location/progression evidence is community-based.
- The split-screen answer is partial because official stores advertise online co-op but do not provide a direct negative split-screen statement.
- Prices remain region- and time-sensitive and are linked to official storefronts instead of presented as one global number.

## Local route smoke results

```text
/                         200
/puzzles/                 200
/puzzles/4166-1899/       200
/multiplayer/             200
/platforms/               200
/about/                   200
/robots.txt               200
/sitemap.xml              200
/missing-guide/           404
```
