import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

test("footer links every trust page and route files exist", async () => {
  const footer = await readFile(new URL("../components/site-footer.tsx", import.meta.url), "utf8");
  for (const route of ["about", "contact", "privacy", "terms"]) {
    assert.match(footer, new RegExp(`href="/${route}/"`));
    await access(new URL(`../app/${route}/page.tsx`, import.meta.url));
  }
  await access(new URL("../public/llms.txt", import.meta.url));
});
