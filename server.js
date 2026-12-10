const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {
  if (req.url === "/test-loader" || req.url === "/test-loader.lua") {
    const lua = fs.readFileSync(path.join(__dirname, "test-loader.lua"), "utf8");
    res.writeHead(200, {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store"
    });
    return res.end(lua);
  }

  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("GitHub-backed benign loader test is online.\n");
});

const port = process.env.PORT || 3000;
server.listen(port);
