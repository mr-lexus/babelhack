import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import "../website/build.mjs";

const root = fileURLToPath(new URL("../artifacts/pages/", import.meta.url));
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".mp3": "audio/mpeg",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};
const server = createServer(async (request, response) => {
  try {
    let pathname = decodeURIComponent(
      new URL(request.url, "http://localhost").pathname,
    );
    if (pathname === "/") {
      response.writeHead(302, { Location: "/babelhack/" });
      response.end();
      return;
    }
    if (!pathname.startsWith("/babelhack/")) {
      response.writeHead(404);
      response.end();
      return;
    }
    pathname = pathname.slice("/babelhack/".length);
    const file = path.resolve(root, pathname || "index.html");
    if (!file.startsWith(root)) {
      response.writeHead(403);
      response.end();
      return;
    }
    const body = await readFile(file);
    const headers = {
      "Content-Type": types[path.extname(file)] || "application/octet-stream",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    };
    // Safari requests a byte range before allowing scrubbing through the demo.
    const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.range ?? "");
    if (range && path.extname(file) === ".mp3") {
      const start = Number(range[1]);
      const end = Math.min(
        Number(range[2] || body.length - 1),
        body.length - 1,
      );
      if (start > end) {
        response.writeHead(416, { "Content-Range": `bytes */${body.length}` });
        response.end();
        return;
      }
      response.writeHead(206, {
        ...headers,
        "Accept-Ranges": "bytes",
        "Content-Range": `bytes ${start}-${end}/${body.length}`,
        "Content-Length": end - start + 1,
      });
      response.end(body.subarray(start, end + 1));
      return;
    }
    response.writeHead(200, { ...headers, "Content-Length": body.length });
    response.end(body);
  } catch {
    response.writeHead(404);
    response.end("Not found");
  }
});
server.listen(1431, "127.0.0.1", () =>
  console.log("Babel Hack website: http://127.0.0.1:1431/babelhack/"),
);
