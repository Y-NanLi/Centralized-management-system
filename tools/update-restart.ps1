param(
  [Parameter(Mandatory = $true)][string]$Root,
  [Parameter(Mandatory = $true)][int]$ProcId,
  [Parameter(Mandatory = $true)][int]$Port,
  [string]$Backup = '',
  [Parameter(Mandatory = $true)][string]$ResultFile,
  [string]$From = '',
  [string]$To = ''
)
# 就地更新后的重启器：等旧进程退出 → 起新 node → 探端口；
# 起不来就把备份的代码还原再起一次，结果写进 $ResultFile 给设置页显示。
$ErrorActionPreference = 'Continue'
Set-Location -LiteralPath $Root
# 新进程必须沿用原端口，否则会去抢默认 9000
$env:PORT = [string]$Port
$stepLog = Join-Path (Join-Path $Root 'data\logs') ('update-' + (Get-Date -Format 'yyyyMMdd-HHmmss') + '.log')
function Log($msg) {
  try { Add-Content -LiteralPath $stepLog -Value ("[{0}] {1}" -f (Get-Date -Format 'HH:mm:ss'), $msg) -Encoding UTF8 } catch { }
}

function Start-App {
  $node = Join-Path $Root 'runtime\node\node.exe'
  if (-not (Test-Path -LiteralPath $node)) { $node = 'node.exe' }
  $logDir = Join-Path $Root 'data\logs'
  New-Item -ItemType Directory -Force -Path $logDir | Out-Null
  $stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
  $log = Join-Path $logDir "server-$stamp-update.log"
  Log "start $node server.js  (PORT=$env:PORT)"
  try {
    Start-Process -FilePath $node -ArgumentList 'server.js' -WorkingDirectory $Root -WindowStyle Hidden `
      -RedirectStandardOutput $log -RedirectStandardError "$log.err" | Out-Null
  } catch {
    Log "start failed: $($_.Exception.Message)"
    return $false
  }
  for ($i = 0; $i -lt 60; $i++) {
    Start-Sleep -Seconds 1
    try {
      $r = Invoke-WebRequest -Uri "http://127.0.0.1:$Port/api/public/bootstrap" -UseBasicParsing -TimeoutSec 3
      if ($r.StatusCode -eq 200) { Log 'port up'; return $true }
    } catch { }
  }
  Log 'port never came up'
  return $false
}

function Restore-Backup {
  if (-not $Backup -or -not (Test-Path -LiteralPath $Backup)) { return $false }
  try {
    foreach ($f in 'server.js', 'package.json', 'VERSION') {
      $src = Join-Path $Backup $f
      if (Test-Path -LiteralPath $src) { Copy-Item -LiteralPath $src -Destination (Join-Path $Root $f) -Force }
    }
    foreach ($d in 'src', 'web') {
      $src = Join-Path $Backup $d
      if (-not (Test-Path -LiteralPath $src)) { continue }
      $dst = Join-Path $Root $d
      if (Test-Path -LiteralPath $dst) { Remove-Item -LiteralPath $dst -Recurse -Force }
      Copy-Item -LiteralPath $src -Destination $dst -Recurse -Force
    }
    return $true
  } catch { return $false }
}

Log "waiting 6s for old process to answer its request"
Start-Sleep -Seconds 6
try { Stop-Process -Id $ProcId -Force -ErrorAction Stop; Log "stopped old pid $ProcId" } catch { Log "old pid already gone" }
Start-Sleep -Seconds 2

$started = Start-App
$rolled = $false
if (-not $started) {
  Log 'rollback: restoring backup'
  $rolled = Restore-Backup
  if ($rolled) { $started = Start-App }
}

$ver = ''
try { $ver = (Get-Content -LiteralPath (Join-Path $Root 'VERSION') -Raw).Trim() } catch { }
$obj = [ordered]@{
  ok          = [bool]$started
  rolled_back = [bool]$rolled
  from        = $From
  to          = $ver
  target      = $To
  at          = (Get-Date).ToString('yyyy-MM-ddTHH:mm:ss')
}
try {
  [IO.File]::WriteAllText($ResultFile, ($obj | ConvertTo-Json -Compress), (New-Object Text.UTF8Encoding($false)))
} catch { }
