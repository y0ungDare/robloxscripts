-- Benign GitHub -> Vercel GUI test
local Players = game:GetService("Players")
local TweenService = game:GetService("TweenService")

local player = Players.LocalPlayer
if not player then return end

local playerGui = player:WaitForChild("PlayerGui")
local old = playerGui:FindFirstChild("GitHubVercelGuiTest")
if old then old:Destroy() end

local gui = Instance.new("ScreenGui")
gui.Name = "GitHubVercelGuiTest"
gui.ResetOnSpawn = false
gui.Parent = playerGui

local frame = Instance.new("Frame")
frame.Size = UDim2.fromOffset(420, 210)
frame.Position = UDim2.fromScale(0.5, 0.5)
frame.AnchorPoint = Vector2.new(0.5, 0.5)
frame.BackgroundColor3 = Color3.fromRGB(18, 22, 32)
frame.BackgroundTransparency = 1
frame.Parent = gui

local corner = Instance.new("UICorner")
corner.CornerRadius = UDim.new(0, 18)
corner.Parent = frame

local stroke = Instance.new("UIStroke")
stroke.Color = Color3.fromRGB(0, 220, 170)
stroke.Thickness = 2
stroke.Transparency = 1
stroke.Parent = frame

local title = Instance.new("TextLabel")
title.Size = UDim2.new(1, -30, 0, 48)
title.Position = UDim2.fromOffset(15, 18)
title.BackgroundTransparency = 1
title.Text = "GitHub Loader Test"
title.TextColor3 = Color3.fromRGB(255, 255, 255)
title.TextSize = 28
title.Font = Enum.Font.GothamBold
title.TextTransparency = 1
title.Parent = frame

local status = Instance.new("TextLabel")
status.Size = UDim2.new(1, -40, 0, 55)
status.Position = UDim2.fromOffset(20, 72)
status.BackgroundTransparency = 1
status.Text = "NEW GUI LOADED FROM test-loader.lua"
status.TextWrapped = true
status.TextColor3 = Color3.fromRGB(0, 235, 180)
status.TextSize = 18
status.Font = Enum.Font.GothamMedium
status.TextTransparency = 1
status.Parent = frame

local close = Instance.new("TextButton")
close.Size = UDim2.fromOffset(150, 42)
close.Position = UDim2.new(0.5, -75, 1, -62)
close.BackgroundColor3 = Color3.fromRGB(0, 170, 135)
close.Text = "Close Test"
close.TextColor3 = Color3.new(1, 1, 1)
close.TextSize = 16
close.Font = Enum.Font.GothamBold
close.Parent = frame

local buttonCorner = Instance.new("UICorner")
buttonCorner.CornerRadius = UDim.new(0, 10)
buttonCorner.Parent = close

close.MouseButton1Click:Connect(function()
    gui:Destroy()
end)

TweenService:Create(frame, TweenInfo.new(0.35), {BackgroundTransparency = 0}):Play()
TweenService:Create(stroke, TweenInfo.new(0.35), {Transparency = 0}):Play()
TweenService:Create(title, TweenInfo.new(0.35), {TextTransparency = 0}):Play()
TweenService:Create(status, TweenInfo.new(0.35), {TextTransparency = 0}):Play()

print("New benign GitHub GUI test loaded successfully.")
