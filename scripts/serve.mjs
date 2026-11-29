import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, resolve } from "node:path";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const publicDir = resolve(here, "../public");
const prefix = "/ui-components";
const port = Number(process.env.PORT ?? 4173);

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
};

createServer(async (request, response) => {
  const url = new URL(request.url ?? "/", "http://localhost");

  if (url.pathname === "/" || url.pathname === "") {
    response.writeHead(302, { location: `${prefix}/` });
    response.end();
    return;
  }

  if (!url.pathname.startsWith(`${prefix}/`)) {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end(`not found: ${url.pathname} (try ${prefix}/)\n`);
    return;
  }

  let file = join(publicDir, decodeURIComponent(url.pathname.slice(prefix.length)));
  if (!file.startsWith(publicDir)) {
    response.writeHead(403);
    response.end("forbidden");
    return;
  }

  try {
    const info = await stat(file);
    if (info.isDirectory()) file = join(file, "index.html");
    const body = await readFile(file);
    response.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" });
    response.end(body);
  } catch {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end(`not found: ${url.pathname}\n`);
  }
}).listen(port, () => {
  console.log(`preview: http://localhost:${port}${prefix}/`);
});
