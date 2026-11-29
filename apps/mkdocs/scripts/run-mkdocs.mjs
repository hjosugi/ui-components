import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const local = resolve(here, "../.venv/bin/mkdocs");
const command = existsSync(local) ? local : "mkdocs";

const child = spawn(command, process.argv.slice(2), {
  stdio: "inherit",
  cwd: resolve(here, ".."),
});

child.on("error", (error) => {
  console.error(`failed to start mkdocs: ${error.message}`);
  console.error("install it with: python3 -m venv apps/mkdocs/.venv && apps/mkdocs/.venv/bin/pip install -r apps/mkdocs/requirements.txt");
  process.exit(1);
});

child.on("exit", (code) => process.exit(code ?? 1));
