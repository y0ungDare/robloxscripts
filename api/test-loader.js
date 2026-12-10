module.exports = function handler(req, res) {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.status(200).send([
    "-- Benign GitHub -> Vercel loader test",
    "print('GitHub -> Vercel test worked!')",
    "",
    "local Players = game:GetService('Players')",
    "local player = Players.LocalPlayer",
    "if player then",
    "    print('Test executed for:', player.Name)",
    "end",
    ""
  ].join("\n"));
};
