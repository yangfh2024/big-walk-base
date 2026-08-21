import assert from "node:assert/strict";
import test from "node:test";

async function renderHome() {
  const workerUrl = new URL(
    "../.vercel/output/functions/__server.func/index.mjs",
    import.meta.url,
  );
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    { waitUntil() {} },
  );
}

test("homepage declares the square SVG favicon for search engines", async () => {
  const response = await renderHome();
  assert.equal(response.status, 200);

  const html = await response.text();
  const faviconLinks = html.match(/<link\b[^>]*\brel=["']icon["'][^>]*>/gi) ?? [];

  assert.equal(faviconLinks.length, 1);
  assert.match(faviconLinks[0], /\bhref=["']\/favicon\.svg["']/i);
  assert.match(faviconLinks[0], /\btype=["']image\/svg\+xml["']/i);
  assert.match(faviconLinks[0], /\bsizes=["']any["']/i);
});
