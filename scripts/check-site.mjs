import { readFile, readdir, stat } from "node:fs/promises";
import { extname, join, relative, resolve, sep } from "node:path";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const site = resolve(here, "../public");
const prefix = "/ui-components/";

// These apps render their sections on the client, so their anchors cannot be
// verified from the static HTML. Everything else is checked.
const clientRendered = new Set(["vite", "svelte", "vue", "solid", "lit", "preact", "designs"]);

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(path)));
    else files.push(path);
  }
  return files;
}

async function exists(path) {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

function isClientRendered(path) {
  const [top] = relative(site, path).split(sep);
  return clientRendered.has(top);
}

function safeDecode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

const files = await walk(site);
const htmlFiles = files.filter((file) => extname(file) === ".html");
const cssFiles = files.filter((file) => extname(file) === ".css");
const broken = [];
let checked = 0;

const idsByFile = new Map();
for (const file of htmlFiles) {
  const html = await readFile(file, "utf8");
  const ids = new Set();
  for (const match of html.matchAll(/\sid="([^"]+)"/g)) ids.add(match[1]);
  for (const match of html.matchAll(/<a[^>]*\sname="([^"]+)"/g)) ids.add(match[1]);
  idsByFile.set(file, ids);
}

function resolveTarget(source, target) {
  const [pathPart, hash = ""] = target.split("#");
  const clean = pathPart.split("?")[0];
  if (clean.startsWith(prefix)) return { absolute: resolve(site, clean.slice(prefix.length)), hash };
  if (clean.startsWith("/")) return { absolute: null, external: true, hash };
  return { absolute: resolve(dirname(source), clean || "."), hash };
}

async function checkTarget(source, target) {
  if (!target) return;
  if (/^(?:[a-z]+:|\/\/)/i.test(target)) return;

  if (target.startsWith("#")) {
    const id = safeDecode(target.slice(1));
    if (id && !idsByFile.get(source)?.has(id)) broken.push([relative(site, source), target, "missing same-page anchor"]);
    return;
  }

  const { absolute, external, hash } = resolveTarget(source, target);
  if (external) {
    broken.push([relative(site, source), target, "unexpected absolute path"]);
    return;
  }

  let targetFile = absolute;
  const targetExists = await exists(absolute);
  if (targetExists) {
    const info = await stat(absolute);
    if (info.isDirectory()) targetFile = join(absolute, "index.html");
  } else if (!extname(absolute)) {
    targetFile = join(absolute, "index.html");
  }

  checked += 1;
  if (!(await exists(targetFile))) {
    broken.push([relative(site, source), target, "missing"]);
    return;
  }

  const id = safeDecode(hash);
  if (!id || extname(targetFile) !== ".html" || isClientRendered(targetFile)) return;
  const ids = idsByFile.get(targetFile);
  if (ids && !ids.has(id)) broken.push([relative(site, source), target, `missing anchor #${id}`]);
}

for (const file of htmlFiles) {
  const html = await readFile(file, "utf8");
  // Ignore framework-bound attributes such as x-bind:href, :href and v-bind:src.
  for (const match of html.matchAll(/(?<![\w:-])(?:href|src)="([^"]+)"/g)) {
    await checkTarget(file, match[1]);
  }
}

for (const file of cssFiles) {
  const css = await readFile(file, "utf8");
  for (const match of css.matchAll(/@import\s+(?:url\()?["']([^"']+)["']/g)) {
    await checkTarget(file, match[1]);
  }
  for (const match of css.matchAll(/url\(([^)]+)\)/g)) {
    await checkTarget(file, match[1].replace(/^["']|["']$/g, ""));
  }
}

console.log(`checked ${htmlFiles.length} HTML and ${cssFiles.length} CSS files (${checked} local links)`);
if (broken.length > 0) {
  for (const [source, target, reason] of broken) console.error(`BROKEN ${source} -> ${target} (${reason})`);
  process.exit(1);
}
console.log("no broken local links");
