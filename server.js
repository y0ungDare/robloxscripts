const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {
  if (req.url === "/script-loader" || req.url === "/script-loader.lua") {
    // Browser navigation gets a cosmetic 404; script-fetch requests receive the Lua source.
    const accept = String(req.headers.accept || "").toLowerCase();
    const fetchMode = String(req.headers["sec-fetch-mode"] || "").toLowerCase();
    const fetchDest = String(req.headers["sec-fetch-dest"] || "").toLowerCase();
    const looksLikeBrowserNavigation =
      fetchMode === "navigate" ||
      fetchDest === "document" ||
      accept.includes("text/html");

    if (looksLikeBrowserNavigation) {
      res.writeHead(404, {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store"
      });
      return res.end("404 Not Found\\n");
    }

    const lua = fs.readFileSync(path.join(__dirname, "script-loader.lua"), "utf8");
    res.writeHead(200, {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store"
    });
    return res.end(lua);
  }

  if (req.url === "/test-loader" || req.url === "/test-loader.lua") {
    // Cosmetic browser-navigation gate only; this is not source-code protection.
    const accept = String(req.headers.accept || "").toLowerCase();
    const fetchMode = String(req.headers["sec-fetch-mode"] || "").toLowerCase();
    const fetchDest = String(req.headers["sec-fetch-dest"] || "").toLowerCase();
    const looksLikeBrowserNavigation =
      fetchMode === "navigate" ||
      fetchDest === "document" ||
      accept.includes("text/html");

    if (looksLikeBrowserNavigation) {
      res.writeHead(404, {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store"
      });
      return res.end("404 Not Found\n");
    }

    const lua = fs.readFileSync(path.join(__dirname, "test-loader.lua"), "utf8");
    res.writeHead(200, {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store"
    });
    return res.end(lua);
  }

  if (req.url === "/menu-preview-muted.mp4") {
    const video = fs.readFileSync(path.join(__dirname, "menu-preview-muted.mp4"));
    res.writeHead(200, {
      "Content-Type": "video/mp4",
      "Content-Length": video.length,
      "Accept-Ranges": "bytes",
      "Cache-Control": "public, max-age=3600"
    });
    return res.end(video);
  }

  if (req.url === "/" || req.url === "/index.html") {
    const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store"
    });
    return res.end(html);
  }

  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Not found\n");
});

const port = process.env.PORT || 3000;
server.listen(port);
