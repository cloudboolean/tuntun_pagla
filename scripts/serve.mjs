import { createReadStream, readdirSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, relative, resolve, sep } from "node:path";
import { pipeline } from "node:stream";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

// Use exact filenames even on case-insensitive Windows. Never construct a
// filesystem path from request data or follow symlinks outside the artifact.
export function listFiles(root = resolve("dist")) {
  const files = new Set();
  for (const entry of readdirSync(root, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    files.add(relative(root, join(entry.parentPath, entry.name)).split(sep).join("/"));
  }
  return files;
}

export function createStaticServer(base = "/") {
  const root = resolve("dist");
  const files = listFiles(root);
  return createServer((req, res) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.writeHead(405, { Allow: "GET, HEAD" }).end();
      return;
    }
    // Parse the request target as an origin-relative path only. URL() would
    // treat //example.org/services as another host and normalize it to /services.
    const rawPath = req.url.split("?", 1)[0];
    const search = req.url.slice(rawPath.length);
    let path;
    try {
      path = decodeURIComponent(rawPath);
    } catch {
      res.writeHead(400).end();
      return;
    }
    const valid = rawPath.startsWith("/") && !/%2f|%5c/i.test(rawPath) &&
      path.startsWith(base) && !path.includes("//") && !path.includes("\\");
    const name = valid ? path.slice(base.length) : "";
    const document = path.endsWith("/") ? name + "index.html" : name;
    if (valid && !path.endsWith("/") && files.has(name + "/index.html")) {
      res.writeHead(301, { Location: rawPath + "/" + search }).end();
      return;
    }
    const found = valid && files.has(document);
    const file = found ? document : "404.html";
    res.writeHead(found ? 200 : 404, {
      "Content-Type": types[extname(file)] ?? "application/octet-stream",
      "Cache-Control": "no-cache",
      "X-Content-Type-Options": "nosniff",
    });
    if (req.method === "HEAD" || !files.has(file)) {
      res.end();
      return;
    }
    pipeline(createReadStream(join(root, file)), res, (error) => {
      if (error && error.code !== "ERR_STREAM_PREMATURE_CLOSE") console.error(error.message);
    });
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { values: { host, port } } = parseArgs({
    options: {
      host: { type: "string", default: "127.0.0.1" },
      port: { type: "string", default: "4173" },
    },
  });
  const { basePath } = await import("../dist-ssr/entry-server.js");
  const server = createStaticServer(basePath);
  server.listen(Number(port), host, () => {
    console.log(`Serving dist at http://${host}:${server.address().port}${basePath} (no SPA fallback)`);
  });
}
