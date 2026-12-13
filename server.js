/* Tiny zero-dependency static server for local preview and simple hosting.
   Run:  node server.js        (or: npm start)  ->  http://localhost:4173 */
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = __dirname;
const PORT = process.env.PORT || 4173;
const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml", ".xml": "application/xml; charset=utf-8",
  ".md": "text/markdown; charset=utf-8", ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8", ".png": "image/png", ".jpg": "image/jpeg",
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(new URL(req.url, "http://x").pathname);
  let file = path.join(ROOT, urlPath === "/" ? "index.html" : urlPath);
  if (!file.startsWith(ROOT)) { res.writeHead(403).end("Forbidden"); return; }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) {
      // Friendly 404 that still offers the phone — this site's visitors are grieving.
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      res.end('<!doctype html><html lang="en"><body style="font-family:Georgia,serif;max-width:40rem;margin:3rem auto;padding:0 1rem"><h1>That page was not found</h1><p>Please call us — a human will help. Or go to the <a href="/">homepage</a>.</p></body></html>');
      return;
    }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  });
});
server.listen(PORT, () => console.log(`Vaikunth Moksha preview: http://localhost:${PORT}`));
