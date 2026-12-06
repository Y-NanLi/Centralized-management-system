param(
  [Parameter(Mandatory = $true)][string]$Root,
  [Parameter(Mandatory = $true)][int]$ProcId,
  [Parameter(Mandatory = $true)][int]$Port,
  [string]$Backup = '',
  [string]$Stage = '',
  [Parameter(Mandatory = $true)][string]$ResultFile,
  [string]$From = '',
  [string]$To = ''
)
# 就地更新后的重启器：等旧进程退出 → 把暂存目录里的新代码覆盖到位 → 起新 node → 探端口；
# 起不来就把备份的旧代码还原再起一次，结果写进 $ResultFile 给设置页显示。
# 注意：本脚本自己是从暂存目录里跑的，所以覆盖 tools\update-restart.ps1 不会影响正在运行的自己。
$ErrorActionPreference = 'Continue'
Set-Location -LiteralPath $Root
# 从 node 里被拉起来时，本进程和 node 共用一个控制台：node 一被杀，控制台关闭事件会把这脚本也带走。
# 所以先把自己换成一个独立窗口的进程，再干活。
if (-not $env:CRM_UPD_DETACHED) {
  $childArgs = @(
    '-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass',
    '-File', $PSCommandPath,
    '-Root', $Root, '-ProcId', "$ProcId", '-Port', "$Port",
    '-ResultFile', $ResultFile, '-From', $From, '-To', $To
  )
  if ($Backup) { $childArgs += @('-Backup', $Backup) }
  if ($Stage) { $childArgs += @('-Stage', $Stage) }
  $env:CRM_UPD_DETACHED = '1'
  try {
    Start-Process -FilePath 'powershell' -ArgumentList $childArgs -WindowStyle Hidden | Out-Null
  } catch { }
  exit 0
}
# 新进程必须沿用原端口，否则会去抢默认 9000
$env:PORT = [string]$Port
$logDir = Join-Path $Root 'data\logs'
New-Item -ItemType Directory -Force -Path $logDir | Out-Null
$stepLog = Join-Path $logDir ('update-' + (Get-Date -Format 'yyyyMMdd-HHmmss') + '.log')
function Log($msg) {
  try { Add-Content -LiteralPath $stepLog -Value ("[{0}] {1}" -f (Get-Date -Format 'HH:mm:ss'), $msg) -Encoding UTF8 } catch { }
}

function Start-App {
  $node = Join-Path $Root 'runtime\node\node.exe'
  if (-not (Test-Path -LiteralPath $node)) { $node = 'node.exe' }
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

function Apply-Stage {
  if (-not $Stage -or -not (Test-Path -LiteralPath $Stage)) { Log 'no stage dir'; return $false }
  foreach ($f in 'server.js', 'package.json', 'VERSION') {
    $src = Join-Path $Stage $f
    if (Test-Path -LiteralPath $src) {
      Copy-Item -LiteralPath $src -Destination (Join-Path $Root $f) -Force
      Log "stage -> $f"
    }
  }
  foreach ($d in 'src', 'web') {
    $src = Join-Path $Stage $d
    if (-not (Test-Path -LiteralPath $src)) { Log "stage missing $d"; return $false }
    robocopy $src (Join-Path $Root $d) /MIR /NFL /NDL /NJH /NJS /NP /R:2 /W:1 | Out-Null
    if ($LASTEXITCODE -ge 8) { Log "robocopy $d failed code=$LASTEXITCODE"; return $false }
    Log "stage -> $d"
  }
  $newer = Join-Path $Stage 'tools\update-restart.ps1'
  if (Test-Path -LiteralPath $newer) {
    New-Item -ItemType Directory -Force -Path (Join-Path $Root 'tools') | Out-Null
    Copy-Item -LiteralPath $newer -Destination (Join-Path $Root 'tools\update-restart.ps1') -Force
    Log 'stage -> tools\update-restart.ps1'
  }
  return $true
}

function Restore-Backup {
  if (-not $Backup -or -not (Test-Path -LiteralPath $Backup)) { Log 'no backup dir'; return $false }
  try {
    foreach ($f in 'server.js', 'package.json', 'VERSION') {
      $src = Join-Path $Backup $f
      if (Test-Path -LiteralPath $src) { Copy-Item -LiteralPath $src -Destination (Join-Path $Root $f) -Force }
    }
    foreach ($d in 'src', 'web') {
      $src = Join-Path $Backup $d
      if (-not (Test-Path -LiteralPath $src)) { continue }
      robocopy $src (Join-Path $Root $d) /MIR /NFL /NDL /NJH /NJS /NP /R:2 /W:1 | Out-Null
    }
    Log 'backup restored'
    return $true
  } catch { Log "restore failed: $($_.Exception.Message)"; return $false }
}

Log "waiting 6s for old process to answer its request"
Start-Sleep -Seconds 6
try { Stop-Process -Id $ProcId -Force -ErrorAction Stop; Log "stopped old pid $ProcId" } catch { Log 'old pid already gone' }
Start-Sleep -Seconds 2

$applied = Apply-Stage
$started = $false
$rolled = $false
if ($applied) {
  $started = Start-App
} else {
  Log 'stage apply failed, restoring'
}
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
  Log ('result ' + ($obj | ConvertTo-Json -Compress))
} catch { }
