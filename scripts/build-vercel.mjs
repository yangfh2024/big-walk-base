import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const viteCliPath = fileURLToPath(
  new URL("../node_modules/vite/bin/vite.js", import.meta.url),
);
const buildResult = spawnSync(process.execPath, [viteCliPath, "build"], {
  env: { ...process.env, NITRO_PRESET: "vercel" },
  stdio: "inherit",
});

if (buildResult.error) {
  throw new Error(`Unable to start the Vercel build: ${buildResult.error.message}`, {
    cause: buildResult.error,
  });
}

if (buildResult.status === null) {
  throw new Error(
    `Vercel build ended without an exit code (signal: ${buildResult.signal})`,
  );
}

process.exit(buildResult.status);
