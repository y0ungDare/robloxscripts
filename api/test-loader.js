const fs = require("fs");
const path = require("path");

module.exports = function handler(req, res) {
  const file = path.join(process.cwd(), "test-loader.lua");
  const lua = fs.readFileSync(file, "utf8");

  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.status(200).send(lua);
};
