import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const readRepositoryFile = (path) =>
  readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("builds a Nitro deployment bundle for Vercel", async () => {
  const [packageSource, vercelSource, viteConfig, buildLauncher] =
    await Promise.all([
      readRepositoryFile("package.json"),
      readRepositoryFile("vercel.json"),
      readRepositoryFile("vite.config.ts"),
      readRepositoryFile("scripts/build-vercel.mjs"),
    ]);
  const packageJson = JSON.parse(packageSource);
  const vercelConfig = JSON.parse(vercelSource);

  assert.equal(
    packageJson.scripts["build:vercel"],
    "node scripts/build-vercel.mjs",
  );
  assert.ok(packageJson.devDependencies.nitro);
  assert.equal(vercelConfig.buildCommand, "npm run build:vercel");
  assert.equal(Object.hasOwn(vercelConfig, "outputDirectory"), false);
  assert.ok(packageJson.devDependencies["@tailwindcss/vite"]);
  assert.equal(packageJson.devDependencies["@tailwindcss/postcss"], undefined);
  assert.match(viteConfig, /from ["']@tailwindcss\/vite["']/);
  assert.match(viteConfig, /tailwindcss\(\)/);
  assert.match(viteConfig, /from ["']nitro\/vite["']/);
  assert.match(viteConfig, /nitro\(\)/);
  assert.doesNotMatch(viteConfig, /@cloudflare\/vite-plugin/);
  assert.match(buildLauncher, /NITRO_PRESET:\s*["']vercel["']/);
});
