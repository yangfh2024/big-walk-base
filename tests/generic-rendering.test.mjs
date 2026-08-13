import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const readTemplateFile = (path) =>
  readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("rendering code reads game identity from site configuration", async () => {
  const sources = await Promise.all([
    readTemplateFile("app/layout.tsx"),
    readTemplateFile("app/page.tsx"),
    readTemplateFile("app/[...slug]/page.tsx"),
    readTemplateFile("components/article-page.tsx"),
    readTemplateFile("components/site-footer.tsx"),
    readTemplateFile("components/site-header.tsx"),
  ]);
  const combinedSource = sources.join("\n");

  assert.match(combinedSource, /siteConfig/);
  assert.doesNotMatch(
    combinedSource,
    /Aion|Aion2Base|NCSOFT|Elyos|Asmodian|Founder/i,
  );
});

test("content validation derives the approved route set from pages.json", async () => {
  const source = await readTemplateFile("scripts/check-content.mjs");

  assert.match(source, /pages\.length, 20/);
  assert.match(source, /contentPages\.length, 19/);
  assert.match(source, /section === "Guides"/);
  assert.doesNotMatch(source, /global-release-date/);
});
