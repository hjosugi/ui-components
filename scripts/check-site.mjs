import { readFile, readdir, stat } from "node:fs/promises";
import { extname, join, relative, resolve } from "node:path";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const site = resolve(here, "../public");
const prefix = "/ui-components/";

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

const files = await walk(site);
const htmlFiles = files.filter((file) => extname(file) === ".html");
const cssFiles = files.filter((file) => extname(file) === ".css");
const broken = [];
let checked = 0;

async function checkTarget(source, target) {
  if (!target) return;
  if (/^(?:[a-z]+:|\/\/|#)/i.test(target)) return;
  const clean = target.split("#")[0].split("?")[0];
  if (!clean) return;

  let absolute;
  if (clean.startsWith(prefix)) {
    absolute = resolve(site, clean.slice(prefix.length));
  } else if (clean.startsWith("/")) {
    broken.push([relative(site, source), target, "unexpected absolute path"]);
    return;
  } else {
    absolute = resolve(dirname(source), clean);
  }

  checked += 1;
  if (await exists(absolute)) return;
  if (!extname(absolute) && (await exists(join(absolute, "index.html")))) return;
  broken.push([relative(site, source), target, "missing"]);
}

for (const file of htmlFiles) {
  const html = await readFile(file, "utf8");
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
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
