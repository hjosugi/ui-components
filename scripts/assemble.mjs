import { cp, mkdir, rm, stat, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const out = resolve(root, "public");

async function exists(path) {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

async function copyIfExists(from, to, label) {
  if (!(await exists(from))) {
    console.warn(`! skip ${label}: ${from} is missing (build the app first)`);
    return false;
  }
  await cp(from, to, { recursive: true });
  console.log(`+ ${label} -> public/${to.startsWith(out) ? to.slice(out.length + 1) : to}`);
  return true;
}

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

await cp(resolve(root, "landing"), out, { recursive: true });
console.log("+ landing -> public/");

await mkdir(resolve(out, "assets/styles"), { recursive: true });
await cp(resolve(root, "packages/styles/src"), resolve(out, "assets/styles"), { recursive: true });
console.log("+ styles -> public/assets/styles");

await copyIfExists(resolve(root, "apps/vite/dist"), resolve(out, "vite"), "vite");
await copyIfExists(resolve(root, "apps/astro/dist"), resolve(out, "astro"), "astro");
await copyIfExists(resolve(root, "apps/svelte/dist"), resolve(out, "svelte"), "svelte");
await copyIfExists(resolve(root, "apps/mkdocs/site"), resolve(out, "mkdocs"), "mkdocs");

await writeFile(resolve(out, ".nojekyll"), "");
console.log("+ .nojekyll");
console.log(`\nassembled ${out}`);
