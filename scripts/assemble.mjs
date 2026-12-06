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
await copyIfExists(resolve(root, "apps/vue/dist"), resolve(out, "vue"), "vue");
await copyIfExists(resolve(root, "apps/solid/dist"), resolve(out, "solid"), "solid");
await copyIfExists(resolve(root, "apps/lit/dist"), resolve(out, "lit"), "lit");
await copyIfExists(resolve(root, "apps/preact/dist"), resolve(out, "preact"), "preact");
await copyIfExists(resolve(root, "apps/alpine/dist"), resolve(out, "alpine"), "alpine");
await copyIfExists(resolve(root, "apps/vanilla/dist"), resolve(out, "vanilla"), "vanilla");
await copyIfExists(resolve(root, "apps/designs/dist"), resolve(out, "designs"), "designs");
await copyIfExists(resolve(root, "apps/bootstrap/dist"), resolve(out, "bootstrap"), "bootstrap");
await copyIfExists(resolve(root, "apps/tailwind/dist"), resolve(out, "tailwind"), "tailwind");
await copyIfExists(resolve(root, "apps/bulma/dist"), resolve(out, "bulma"), "bulma");
await copyIfExists(resolve(root, "apps/pico/dist"), resolve(out, "pico"), "pico");
await copyIfExists(resolve(root, "apps/daisyui/dist"), resolve(out, "daisyui"), "daisyui");
await copyIfExists(resolve(root, "apps/openprops/dist"), resolve(out, "openprops"), "openprops");
await copyIfExists(resolve(root, "apps/water/dist"), resolve(out, "water"), "water");
await copyIfExists(resolve(root, "apps/shoelace/dist"), resolve(out, "shoelace"), "shoelace");
await copyIfExists(resolve(root, "apps/unocss/dist"), resolve(out, "unocss"), "unocss");
await copyIfExists(resolve(root, "apps/mvp/dist"), resolve(out, "mvp"), "mvp");
await copyIfExists(resolve(root, "apps/tufte/dist"), resolve(out, "tufte"), "tufte");
await copyIfExists(resolve(root, "apps/mkdocs/site"), resolve(out, "mkdocs"), "mkdocs");

await writeFile(resolve(out, ".nojekyll"), "");
console.log("+ .nojekyll");
console.log(`\nassembled ${out}`);
