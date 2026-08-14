import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const pages = JSON.parse(
  await readFile(new URL("../content/pages.json", import.meta.url), "utf8"),
);
const site = JSON.parse(
  await readFile(new URL("../content/site.json", import.meta.url), "utf8"),
);
const assets = JSON.parse(
  await readFile(new URL("../content/assets.json", import.meta.url), "utf8"),
);
const assetPaths = new Set(assets.map((asset) => asset.path));

const contentPages = pages.filter((page) => page.path !== "/");
const paths = pages.map((page) => page.path);
const pathSet = new Set(paths);
const keywords = contentPages.map((page) => page.keyword.toLowerCase());
const titles = pages.map((page) => page.title.toLowerCase());
const descriptions = pages.map((page) => page.description.toLowerCase());
const evidenceStatuses = new Set(["verified", "partial", "pending"]);
const sourceKinds = new Set(["official", "editorial", "community"]);

assert.equal(pages.filter((page) => page.path === "/").length, 1, "Expected one homepage");
assert.equal(pages.length, 20, `Expected exactly 20 canonical records, received ${pages.length}`);
assert.equal(contentPages.length, 19, `Expected exactly 19 inner keyword pages, received ${contentPages.length}`);
assert.ok(contentPages.some((page) => page.section === "Guides"), "Expected a Guides category");
assert.equal(pathSet.size, paths.length, "Every page path must be unique");
assert.equal(new Set(keywords).size, keywords.length, "Every primary keyword must be unique");
assert.equal(new Set(titles).size, titles.length, "Every title must be unique");
assert.equal(new Set(descriptions).size, descriptions.length, "Every meta description must be unique");
assert.match(site.siteUrl, /^https:\/\/[a-z0-9.-]+$/i, `siteUrl has invalid value: ${site.siteUrl}`);
assert.ok(assetPaths.has(site.hero.imagePath), `Homepage image does not exist: ${site.hero.imagePath}`);

for (const navigationItem of site.navigation) {
  assert.ok(pathSet.has(navigationItem.href), `Navigation path does not exist: ${navigationItem.href}`);
}

for (const featuredPath of site.featuredPaths) {
  assert.ok(pathSet.has(featuredPath), `Featured path does not exist: ${featuredPath}`);
}

for (const page of pages) {
  if (page.heroImagePath) {
    assert.ok(assetPaths.has(page.heroImagePath), `${page.path}: image does not exist ${page.heroImagePath}`);
  }
  assert.match(page.path, page.path === "/" ? /^\/$/ : /^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*\/$/, `${page.path}: invalid canonical path`);
  assert.ok(page.title.length >= 12, `${page.path}: title is too short`);
  assert.ok(page.description.length >= 70, `${page.path}: description is too short`);
  assert.ok(page.answer.length >= 80, `${page.path}: direct answer is too short`);
  assert.ok(page.facts.length >= 3, `${page.path}: needs at least three key facts`);
  assert.ok(page.sections.length >= 2, `${page.path}: needs at least two sections`);
  assert.ok(page.faqs.length >= 2, `${page.path}: needs at least two FAQs`);
  assert.ok(page.sources.length >= 1, `${page.path}: needs at least one source`);
  assert.match(page.reviewedAt, /^\d{4}-\d{2}-\d{2}$/, `${page.path}: invalid reviewedAt`);
  assert.ok(evidenceStatuses.has(page.evidenceStatus), `${page.path}: invalid evidenceStatus ${page.evidenceStatus}`);

  if (page.evidenceStatus === "verified") {
    assert.ok(page.sources.some((source) => source.tier === 1), `${page.path}: verified pages need a Tier 1 source`);
  }

  if (page.sources.some((source) => source.tier === 3)) {
    const visibleCopy = JSON.stringify([page.answer, page.status, page.sections, page.faqs]);
    assert.match(visibleCopy, /community evidence|community-tested|community report/i, `${page.path}: Tier 3 evidence must be visibly labeled`);
  }

  for (const source of page.sources) {
    assert.match(source.url, /^https:\/\//, `${page.path}: invalid source URL ${source.url}`);
    assert.doesNotMatch(source.url, /example\.com/i, `${page.path}: placeholder source URL`);
    assert.ok([1, 2, 3].includes(source.tier), `${page.path}: invalid source tier ${source.tier}`);
    assert.ok(sourceKinds.has(source.kind), `${page.path}: invalid source kind ${source.kind}`);
    assert.doesNotMatch(source.title, /placeholder|example/i, `${page.path}: placeholder source title`);
  }

  for (const relatedPath of page.relatedPaths) {
    assert.ok(pathSet.has(relatedPath), `${page.path}: broken related path ${relatedPath}`);
    assert.notEqual(relatedPath, page.path, `${page.path}: cannot link to itself`);
  }
}

console.log(`Validated ${contentPages.length} keyword pages with 0 broken internal links.`);
