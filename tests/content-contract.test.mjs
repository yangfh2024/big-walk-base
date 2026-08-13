import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function readTemplateJson(relativePath) {
  try {
    return JSON.parse(
      await readFile(new URL(`../${relativePath}`, import.meta.url), "utf8"),
    );
  } catch (error) {
    if (error?.code === "ENOENT") {
      assert.fail(`Required template file is missing: ${relativePath}`);
    }
    throw error;
  }
}

test("template identity comes from site configuration", async () => {
  const site = await readTemplateJson("content/site.json");

  assert.equal(site.siteName, "Big Walk Base");
  assert.equal(site.gameName, "Big Walk");
  assert.equal(site.siteUrl, "https://bigwalkbase.space");
  assert.equal(site.indexingEnabled, true);
  assert.ok(Array.isArray(site.navigation));
  assert.ok(site.navigation.length >= 2);
});

test("site ships the approved 20-page keyword matrix", async () => {
  const pages = await readTemplateJson("content/pages.json");
  const approvedPaths = new Set([
    "/", "/puzzles/", "/multiplayer/", "/platforms/steam/", "/platforms/price/",
    "/multiplayer/how-many-players/", "/platforms/", "/platforms/ps5/",
    "/platforms/switch-2/", "/platforms/xbox/", "/multiplayer/solo/",
    "/multiplayer/split-screen/", "/guides/map/", "/puzzles/4166-1899/",
    "/puzzles/train/", "/platforms/key/", "/guides/backpack/",
    "/puzzles/purple-pieces/", "/guides/trophies/", "/multiplayer/online-fix/",
  ]);
  const contentPages = pages.filter((page) => page.path !== "/");
  const paths = pages.map((page) => page.path);
  const keywords = contentPages.map((page) => page.keyword.toLowerCase());

  assert.equal(pages.filter((page) => page.path === "/").length, 1);
  assert.equal(pages.length, 20);
  assert.equal(contentPages.length, 19);
  assert.equal(new Set(paths).size, paths.length);
  assert.deepEqual(new Set(paths), approvedPaths);
  assert.equal(new Set(keywords).size, keywords.length);
  assert.ok(contentPages.some((page) => page.section === "Guides"));

  for (const page of contentPages) {
    assert.match(page.path, /^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*\/$/);
    assert.ok(page.keyword.length > 0, `Missing keyword for ${page.path}`);
    assert.ok(page.answer.length > 0, `Missing direct answer for ${page.path}`);
    assert.ok(page.sections.length > 0, `Missing sections for ${page.path}`);
    assert.ok(page.sources.length > 0, `Missing sources for ${page.path}`);
    assert.match(page.reviewedAt, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(["verified", "partial", "pending"].includes(page.evidenceStatus));

    for (const source of page.sources) {
      assert.match(source.url, /^https:\/\//, `Invalid source URL: ${source.url}`);
      assert.ok([1, 2, 3].includes(source.tier));
      assert.ok(["official", "editorial", "community"].includes(source.kind));
    }

    for (const relatedPath of page.relatedPaths) {
      assert.ok(paths.includes(relatedPath), `Broken related path: ${relatedPath}`);
    }
  }
});
