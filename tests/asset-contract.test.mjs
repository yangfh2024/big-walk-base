import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { access } from "node:fs/promises";

test("original assets include accessible metadata", async () => {
  const assets = JSON.parse(await readFile(new URL("../content/assets.json", import.meta.url), "utf8"));
  for (const asset of assets) {
    assert.ok(asset.alt.trim(), `${asset.path}: alt`);
    assert.ok(Number.isFinite(asset.width) && asset.width > 0, `${asset.path}: width`);
    assert.ok(Number.isFinite(asset.height) && asset.height > 0, `${asset.path}: height`);
    assert.match(asset.sourceUrl, /^https:\/\//, `${asset.path}: sourceUrl`);
    assert.ok(asset.credit.trim(), `${asset.path}: credit`);
    await access(new URL(`../public${asset.path}`, import.meta.url));
  }
  assert.match(assets.find((asset) => asset.path === "/og.svg").alt, /Big Walk Base/);
});
