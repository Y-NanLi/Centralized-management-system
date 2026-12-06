$ErrorActionPreference = 'Stop'
# 打「增量更新包」：只含代码与前端，不含 data / runtime / node_modules / dist。
# 服务端「版本更新 → 直接更新」下载的就是这个包，解压覆盖后重启即可。
$root = Split-Path -Parent (Split-Path -Parent (Split-Path -Parent $PSCommandPath))
$ver = (Get-Content -LiteralPath (Join-Path $root 'VERSION') -Raw).Trim()
$dist = Join-Path $root 'dist'
$stage = Join-Path $env:TEMP 'crm-update-stage'
$zip = Join-Path $dist ("CRM-Update-$ver.zip")
$sha = "$zip.sha256"

if (-not (Test-Path -LiteralPath $dist)) { New-Item -ItemType Directory -Path $dist | Out-Null }
if (Test-Path -LiteralPath $stage) { Remove-Item -LiteralPath $stage -Recurse -Force }
New-Item -ItemType Directory -Path $stage | Out-Null

Copy-Item -LiteralPath (Join-Path $root 'server.js') -Destination $stage
Copy-Item -LiteralPath (Join-Path $root 'package.json') -Destination $stage
$lock = Join-Path $root 'package-lock.json'
if (Test-Path -LiteralPath $lock) { Copy-Item -LiteralPath $lock -Destination $stage }
Copy-Item -LiteralPath (Join-Path $root 'VERSION') -Destination $stage
Copy-Item -LiteralPath (Join-Path $root 'src') -Destination $stage -Recurse
Copy-Item -LiteralPath (Join-Path $root 'web') -Destination $stage -Recurse
# 重启器也带上：老机器 tools 里可能还没有这个脚本
$toolDir = Join-Path $stage 'tools'
New-Item -ItemType Directory -Path $toolDir | Out-Null
Copy-Item -LiteralPath (Join-Path $root 'tools\update-restart.ps1') -Destination $toolDir

if (Test-Path -LiteralPath $zip) { Remove-Item -LiteralPath $zip -Force }
Compress-Archive -Path (Join-Path $stage '*') -DestinationPath $zip -CompressionLevel Optimal
$h = (Get-FileHash -LiteralPath $zip -Algorithm SHA256).Hash.ToLower()
[IO.File]::WriteAllText($sha, "$h  CRM-Update-$ver.zip`n", (New-Object Text.UTF8Encoding($false)))
Remove-Item -LiteralPath $stage -Recurse -Force

$size = [math]::Round((Get-Item -LiteralPath $zip).Length / 1MB, 2)
Write-Host "更新包：$zip（$size MB）"
Write-Host "校验值：$h"
