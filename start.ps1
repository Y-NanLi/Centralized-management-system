param([switch]$Hidden)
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
    if (-not $Hidden) { Read-Host '按回车关闭窗口' }
    exit 1
  }
}

Write-Host ''
$alreadyRunning = $false
try {
  $r = Invoke-WebRequest -Uri 'http://127.0.0.1:9000/api/public/bootstrap' -TimeoutSec 2 -UseBasicParsing
  if ($r.StatusCode -eq 200) { $alreadyRunning = $true }
} catch { }
if ($alreadyRunning) {
  Write-Host '  集中管理系统已经在运行：http://localhost:9000' -ForegroundColor Green
  if (-not $Hidden) { try { Start-Process 'http://localhost:9000' | Out-Null } catch { } }
  if (-not $Hidden) { Read-Host '按回车关闭窗口' }
  exit 0
}

Write-Host '  集中管理系统启动中… 打开 http://localhost:9000'
if ($Hidden) { Write-Host '  后台运行中（窗口已隐藏，日志见 data\logs）' } else { Write-Host '  关闭本窗口即停止服务' }
Write-Host ''
if (-not $Hidden) { try { Start-Process 'http://localhost:9000' | Out-Null } catch { } }

if ($Hidden) {
  # 后台模式：不弹窗口，node 独立后台运行，输出写入 data\logs 便于排查
  $logDir = Join-Path $PSScriptRoot 'data\logs'
  New-Item -ItemType Directory -Path $logDir -Force | Out-Null
  $stamp = Get-Date -Format 'yyyyMMdd'
  $logOut = Join-Path $logDir "server-$stamp.log"
  $logErr = Join-Path $logDir "server-$stamp.err.log"
  Write-Host "  日志：$logOut"
  $proc = Start-Process -FilePath $node -ArgumentList 'server.js' -WorkingDirectory $PSScriptRoot -WindowStyle Hidden -RedirectStandardOutput $logOut -RedirectStandardError $logErr -PassThru
  Write-Host "  后台进程 PID：$($proc.Id)"
  exit 0
}
& $node 'server.js'

Write-Host ''
Write-Host "服务已退出（代码 $LASTEXITCODE）。" -ForegroundColor Yellow
if (-not $Hidden) { Read-Host '按回车关闭窗口' }
