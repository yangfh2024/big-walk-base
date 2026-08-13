import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import test from "node:test";

const repositoryRoot = new URL("../", import.meta.url);

test("creates the Vercel output bundle", async () => {
  const buildResult = spawnSync(
    process.execPath,
    ["scripts/build-vercel.mjs"],
    {
      cwd: repositoryRoot,
      encoding: "utf8",
    },
  );

  assert.equal(
    buildResult.status,
    0,
    `${buildResult.stdout}\n${buildResult.stderr}`,
  );
  await access(new URL("../.vercel/output/config.json", import.meta.url));
});
