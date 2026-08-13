import assert from "node:assert/strict";
import test from "node:test";

async function renderHomepage() {
  const workerUrl = new URL(
    "../.vercel/output/functions/__server.func/index.mjs",
    import.meta.url,
  );
  workerUrl.searchParams.set("disabled-test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      waitUntil() {},
    },
  );
}

test("missing analytics IDs render no tracking scripts", async () => {
  const response = await renderHomepage();
  const html = await response.text();

  assert.doesNotMatch(html, /data-analytics-provider=/);
  assert.doesNotMatch(html, /googletagmanager\.com\/gtag/);
  assert.doesNotMatch(html, /clarity\.ms\/tag/);
});
