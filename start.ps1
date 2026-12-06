param([switch]$Hidden, [switch]$NoPause)
# 启动 CRM系统：node 跑在后台，窗口只负责启动和显示状态。
# 关掉窗口（或按回车）不会停服务；要停服务双击「停止.bat」。
$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
try { [Console]::OutputEncoding = [System.Text.Encoding]::UTF8 } catch { }

function Test-NeededNode($path) {
  if (-not $path -or -not (Test-Path -LiteralPath $path)) { return $false }
  try {
    $v = (& $path -v 2>$null).Trim().TrimStart('v')
    $major = [int]($v.Split('.')[0])
    return $major -ge 22
  } catch { return $false }
}

function Find-SystemNode {
  $cmd = Get-Command node.exe -ErrorAction SilentlyContinue
  if ($cmd -and (Test-NeededNode $cmd.Source)) { return $cmd.Source }

  $candidates = @(
    (Join-Path $env:ProgramFiles 'nodejs\node.exe'),
    (Join-Path ${env:ProgramFiles(x86)} 'nodejs\node.exe'),
    (Join-Path $env:LOCALAPPDATA 'Programs\nodejs\node.exe'),
    (Join-Path $env:USERPROFILE 'nodejs\node.exe'),
    (Join-Path $env:USERPROFILE 'scoop\apps\nodejs\current\node.exe'),
    'C:\nodejs\node.exe',
    'D:\nodejs\node.exe',
    'C:\Program Files\nodejs\node.exe',
    'D:\Program Files\nodejs\node.exe'
  )
  foreach ($p in $candidates) {
    if ($p -and (Test-NeededNode $p)) { return $p }
  }
  return $null
}

function Install-PortableNode {
  $version = '22.23.2'
  $arch = if ($env:PROCESSOR_ARCHITECTURE -eq 'ARM64') { 'arm64' } else { 'x64' }
  $zipName = "node-v$version-win-$arch.zip"
  $url = "https://nodejs.org/dist/v$version/$zipName"
  $zipPath = Join-Path $env:TEMP $zipName
  $extractDir = Join-Path $env:TEMP "node-v$version-win-$arch-extract"
  $runtimeDir = Join-Path $PSScriptRoot 'runtime'
  $nodeDir = Join-Path $runtimeDir 'node'

  Write-Host "未检测到 Node.js 22，正在下载官方便携版（约 35MB，仅首次启动需要）..." -ForegroundColor Yellow
  [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
  $ProgressPreference = 'SilentlyContinue'
  Invoke-WebRequest -Uri $url -OutFile $zipPath -UseBasicParsing

  if (Test-Path -LiteralPath $extractDir) { Remove-Item -LiteralPath $extractDir -Recurse -Force }
  Expand-Archive -LiteralPath $zipPath -DestinationPath $extractDir -Force
  $expanded = Join-Path $extractDir "node-v$version-win-$arch"
  if (-not (Test-Path -LiteralPath (Join-Path $expanded 'node.exe'))) { throw '下载包结构不正确' }

  New-Item -ItemType Directory -Path $runtimeDir -Force | Out-Null
  if (Test-Path -LiteralPath $nodeDir) { Remove-Item -LiteralPath $nodeDir -Recurse -Force }
  Move-Item -LiteralPath $expanded -Destination $nodeDir
  Remove-Item -LiteralPath $zipPath,$extractDir -Force -ErrorAction SilentlyContinue

  $nodeExe = Join-Path $nodeDir 'node.exe'
  if (-not (Test-NeededNode $nodeExe)) { throw '便携版 Node.js 校验失败' }
  Write-Host "Node.js 已安装到 $nodeDir" -ForegroundColor Green
  return $nodeExe
}

function Test-Running {
  try {
    $r = Invoke-WebRequest -Uri 'http://127.0.0.1:9000/api/public/bootstrap' -TimeoutSec 2 -UseBasicParsing
    return ($r.StatusCode -eq 200)
  } catch { return $false }
}

$node = Join-Path $PSScriptRoot 'runtime\node\node.exe'
if (-not (Test-NeededNode $node)) { $node = Find-SystemNode }

if (-not $node) {
  try { $node = Install-PortableNode }
  catch {
    Write-Host ''
    Write-Host "未检测到 Node.js 22，自动下载失败：$($_.Exception.Message)" -ForegroundColor Red
    Write-Host '请手动安装 Node.js 22 LTS 后重新双击“启动.bat”：'
    Write-Host 'https://nodejs.org/zh-cn/download'
    Write-Host ''
    if (-not $NoPause) { Read-Host '按回车关闭窗口' }
    exit 1
  }
}

if (Test-Running) {
  Write-Host ''
  Write-Host '  CRM系统已经在运行：http://localhost:9000' -ForegroundColor Green
  Write-Host '  不用再启动一次；要停服务双击「停止.bat」。'
  Write-Host ''
  if (-not $NoPause) {
    try { Start-Process 'http://localhost:9000' | Out-Null } catch { }
    Read-Host '按回车关闭本窗口（服务继续运行）'
  }
  exit 0
}

$logDir = Join-Path $PSScriptRoot 'data\logs'
New-Item -ItemType Directory -Force -Path $logDir | Out-Null
$stamp = Get-Date -Format 'yyyyMMdd'
$logOut = Join-Path $logDir "server-$stamp.log"
$logErr = Join-Path $logDir "server-$stamp.err.log"

Write-Host ''
Write-Host '  CRM系统启动中…'
# 关键：node 用独立隐藏进程跑，输出重定向到日志文件。
# 这样它不挂在当前控制台上，窗口被关掉、被鼠标选中、断网都不影响服务。
$proc = Start-Process -FilePath $node -ArgumentList 'server.js' -WorkingDirectory $PSScriptRoot `
  -WindowStyle Hidden -RedirectStandardOutput $logOut -RedirectStandardError $logErr -PassThru
Set-Content -LiteralPath (Join-Path $PSScriptRoot 'data\server.pid') -Value $proc.Id -Encoding ascii

$ok = $false
for ($i = 0; $i -lt 24; $i++) {
  Start-Sleep -Milliseconds 500
  if ($proc.HasExited) { break }
  if (Test-Running) { $ok = $true; break }
}

if ($proc.HasExited) {
  Write-Host ''
  Write-Host "  启动失败（进程已退出）。看日志：$logErr" -ForegroundColor Red
  if (Test-Path -LiteralPath $logErr) { Get-Content -LiteralPath $logErr -Tail 15 | ForEach-Object { Write-Host "  $_" } }
} elseif ($ok) {
  Write-Host ''
  Write-Host "  CRM系统已在后台运行：http://localhost:9000" -ForegroundColor Green
  Write-Host "  进程 PID：$($proc.Id)    日志：$logOut"
  Write-Host '  ★ 关闭本窗口不会停止服务；要停服务双击「停止.bat」。'
} else {
  Write-Host ''
  Write-Host "  已在后台启动（PID $($proc.Id)），端口还没响应，稍等几秒再刷新浏览器。" -ForegroundColor Yellow
  Write-Host "  日志：$logOut"
}

if ($Hidden) { exit 0 }
if (-not $NoPause) {
  try { Start-Process 'http://localhost:9000' | Out-Null } catch { }
  Write-Host ''
  Read-Host '按回车关闭本窗口（服务继续运行）'
}
