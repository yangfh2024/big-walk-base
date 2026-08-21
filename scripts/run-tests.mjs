import { spawnSync } from "node:child_process";

const npmCliPath = process.env.npm_execpath;

if (!npmCliPath) {
  throw new Error("npm_execpath is required; run tests with npm test");
}

function run(command, arguments_, environment = process.env) {
  const result = spawnSync(command, arguments_, {
    env: environment,
    stdio: "inherit",
  });

  if (result.error) {
    throw result.error;
  }

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

run(process.execPath, [
  "--test",
  "tests/analytics-config.test.mjs",
  "tests/asset-contract.test.mjs",
  "tests/content-contract.test.mjs",
  "tests/evidence-contract.test.mjs",
  "tests/generic-rendering.test.mjs",
  "tests/home-video.test.mjs",
  "tests/trust-pages.test.mjs",
  "tests/vercel-deployment.test.mjs",
]);
run(process.execPath, [npmCliPath, "run", "build:vercel"], {
  ...process.env,
  NEXT_PUBLIC_GA_MEASUREMENT_ID: "",
  NEXT_PUBLIC_CLARITY_PROJECT_ID: "",
});
run(process.execPath, ["--test", "tests/analytics-disabled.test.mjs"]);
run(process.execPath, [npmCliPath, "run", "build:vercel"], {
  ...process.env,
  NEXT_PUBLIC_GA_MEASUREMENT_ID: "G-TEST123456",
  NEXT_PUBLIC_CLARITY_PROJECT_ID: "clarity1234",
});
run(process.execPath, [
  "--test",
  "tests/favicon.test.mjs",
]);
run(process.execPath, [
  "--test",
  "tests/vercel-build.test.mjs",
]);
