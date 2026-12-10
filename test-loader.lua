-- Benign GitHub -> Vercel test payload
print("GitHub Lua file loaded successfully!")

local Players = game:GetService("Players")
local player = Players.LocalPlayer

if player then
    print("Hello from test-loader.lua, " .. player.Name .. "!")
end
