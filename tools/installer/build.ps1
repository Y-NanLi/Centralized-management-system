# 生成 Windows 安装程序：把项目打成 payload.zip，再编成一个 exe
# 用法：右键“用 PowerShell 运行”，或在 PowerShell 里执行 .\build.ps1
param(
  [string]$OutDir = ''
)

$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$root = (Resolve-Path (Join-Path $here '..\..')).Path
if (-not $OutDir) { $OutDir = Join-Path $root 'dist' }
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

$ver = (Get-Content (Join-Path $root 'VERSION') -Raw).Trim()
Write-Host "版本 $ver，项目目录 $root"

$stage = 'C:\Temp\crm-stage'
$zip = 'C:\Temp\crm-payload.zip'
if (Test-Path $stage) { Remove-Item $stage -Recurse -Force }
if (Test-Path $zip) { Remove-Item $zip -Force }
New-Item -ItemType Directory -Path $stage -Force | Out-Null

Write-Host '收集文件（跳过 data / .git / dist）…'
$rc = robocopy $root $stage /E /XD (Join-Path $root 'data') (Join-Path $root '.git') (Join-Path $root '.github') (Join-Path $root 'dist') (Join-Path $root 'datalogs') /XF *.log /NFL /NDL /NJH /NJS /NP
if ($LASTEXITCODE -ge 8) { throw "robocopy 失败，退出码 $LASTEXITCODE" }

# runtime\node 里只留 node.exe 本体，npm 那一套用不上，能省 8MB
$rn = Join-Path $stage 'runtime\node'
if (Test-Path $rn) {
  foreach ($n in 'npm','npm.cmd','npm.ps1','npx','npx.cmd','npx.ps1','corepack','corepack.cmd','install_tools.bat','nodevars.bat','node_modules') {
    $p = Join-Path $rn $n
    if (Test-Path $p) { Remove-Item $p -Recurse -Force }
  }
}
# runtime/ 不进 git，换台机器打包时用本机 Node 顶上（必须 22+）
if (-not (Test-Path (Join-Path $rn 'node.exe'))) {
  $sysNode = Get-Command node.exe -ErrorAction SilentlyContinue
  if (-not $sysNode) { throw '既没有 runtime\node\node.exe，本机也找不到 Node.js 22，装一个再来打包' }
  New-Item -ItemType Directory -Force -Path $rn | Out-Null
  Copy-Item $sysNode.Source (Join-Path $rn 'node.exe') -Force
  Write-Host "用本机 Node 顶上：$($sysNode.Source)"
}

Copy-Item (Join-Path $here 'crm.ico') (Join-Path $stage 'crm.ico') -Force

Write-Host '压缩 payload…'
# 7-Zip：本机装在默认位置，GitHub Actions 上也在这个路径；再不然用 PATH 里的
$sevenZip = 'C:\Program Files\7-Zip\7z.exe'
if (-not (Test-Path $sevenZip)) {
  $cmd = Get-Command 7z.exe -ErrorAction SilentlyContinue
  if ($cmd) { $sevenZip = $cmd.Source }
}
if (-not (Test-Path $sevenZip)) {
  foreach ($p in @('C:\Program Files (x86)\7-Zip\7z.exe', "$env:ProgramFiles\7-Zip\7z.exe", "$env:ChocolateyInstall\bin\7z.exe")) {
    if ($p -and (Test-Path $p)) { $sevenZip = $p; break }
  }
}
if (-not (Test-Path $sevenZip)) { throw '找不到 7z.exe（装一个 7-Zip，或把它加进 PATH）' }
& $sevenZip a -tzip -mx=7 -bso0 -bsp0 $zip (Join-Path $stage '*') | Out-Null
if ($LASTEXITCODE -ne 0) { throw "7z 打包失败，退出码 $LASTEXITCODE" }
Write-Host ("payload.zip {0:N1} MB" -f ((Get-Item $zip).Length / 1MB))

# csc：Win10/11 自带 .NET Framework 4.x，GitHub Actions 的 windows-latest 也有
$csc = 'C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe'
if (-not (Test-Path $csc)) {
  $found = Get-ChildItem "$env:WINDIR\Microsoft.NET\Framework64\v4.*\csc.exe" -ErrorAction SilentlyContinue |
    Sort-Object FullName -Descending | Select-Object -First 1
  if ($found) { $csc = $found.FullName }
}
if (-not (Test-Path $csc)) {
  $cmd = Get-Command csc.exe -ErrorAction SilentlyContinue
  if ($cmd) { $csc = $cmd.Source }
}
if (-not (Test-Path $csc)) { throw '找不到 csc.exe（需要 .NET Framework 4.x）' }
$out = Join-Path $OutDir ("CRM系统-安装程序-v$ver.exe")
$cscArgs = @(
  '/nologo', '/target:winexe', '/codepage:65001', '/optimize+',
  "/win32icon:$here\crm.ico",
  "/resource:$zip,payload.zip",
  "/out:$out",
  '/r:System.dll', '/r:System.Drawing.dll', '/r:System.Windows.Forms.dll',
  '/r:System.IO.Compression.dll', '/r:System.IO.Compression.FileSystem.dll',
  (Join-Path $here 'Installer.cs')
)
Write-Host '编译安装程序…'
& $csc @cscArgs
if ($LASTEXITCODE -ne 0) { throw "编译失败，退出码 $LASTEXITCODE" }

$f = Get-Item $out
Write-Host ("完成：{0}（{1:N1} MB）" -f $f.FullName, ($f.Length / 1MB))

# 同时打一份增量更新包（服务端「直接更新」用）
powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $here 'pack-update.ps1')
