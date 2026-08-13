import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const pages = JSON.parse(await readFile(new URL("../content/pages.json", import.meta.url), "utf8"));

test("evidence metadata is explicit and source tiers are valid", () => {
  for (const page of pages) {
    assert.match(page.reviewedAt, /^\d{4}-\d{2}-\d{2}$/, `${page.path}: reviewedAt`);
    assert.ok(["verified", "partial", "pending"].includes(page.evidenceStatus), `${page.path}: evidenceStatus`);
    for (const source of page.sources) {
      assert.ok([1, 2, 3].includes(source.tier), `${page.path}: source tier`);
      assert.ok(["official", "editorial", "community"].includes(source.kind), `${page.path}: source kind`);
    }
    if (page.evidenceStatus === "verified") {
      assert.ok(page.sources.some((source) => source.tier === 1), `${page.path}: verified without official source`);
    }
    if (page.sources.some((source) => source.tier === 3)) {
      assert.match(JSON.stringify(page), /community evidence|community-tested|community report/i, `${page.path}: unlabeled community evidence`);
    }
  }
});
