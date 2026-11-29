import { cp, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = resolve(here, "../../../packages/styles/src");
const target = resolve(here, "../docs/assets/styles");

await mkdir(target, { recursive: true });
await cp(source, target, { recursive: true });
console.log(`styles copied to ${target}`);
