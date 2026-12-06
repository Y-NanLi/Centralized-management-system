param([switch]$NoPause)
# 停止 CRM系统后台服务（启动.bat 启动的那个）
$ErrorActionPreference = 'Continue'
Set-Location -LiteralPath $PSScriptRoot
try { [Console]::OutputEncoding = [System.Text.Encoding]::UTF8 } catch { }

$stopped = @()
$pidFile = Join-Path $PSScriptRoot 'data\server.pid'

if (Test-Path -LiteralPath $pidFile) {
  $procId = 0
  [void][int]::TryParse((Get-Content -LiteralPath $pidFile -Raw).Trim(), [ref]$procId)
  if ($procId -gt 0) {
    $p = Get-Process -Id $procId -ErrorAction SilentlyContinue
    if ($p -and $p.ProcessName -match 'node') {
      Stop-Process -Id $procId -Force -ErrorAction SilentlyContinue
      $stopped += $procId
    }
  }
  Remove-Item -LiteralPath $pidFile -Force -ErrorAction SilentlyContinue
}

# 兜底：pid 文件丢了也能按 9000 端口找
$conns = Get-NetTCPConnection -LocalPort 9000 -State Listen -ErrorAction SilentlyContinue
foreach ($procId in ($conns | Select-Object -ExpandProperty OwningProcess -Unique)) {
  if ($procId -and $procId -ne 0 -and ($stopped -notcontains $procId)) {
    $p = Get-Process -Id $procId -ErrorAction SilentlyContinue
    if ($p -and $p.ProcessName -match 'node') {
      Stop-Process -Id $procId -Force -ErrorAction SilentlyContinue
      $stopped += $procId
    }
  }
}

Start-Sleep -Milliseconds 600
$stillUp = $false
try {
  $r = Invoke-WebRequest -Uri 'http://127.0.0.1:9000/api/public/bootstrap' -TimeoutSec 2 -UseBasicParsing
  $stillUp = ($r.StatusCode -eq 200)
} catch { }

Write-Host ''
if ($stillUp) {
  Write-Host '  9000 端口还有响应，可能被别的程序占用：netstat -ano | findstr 9000' -ForegroundColor Yellow
} elseif ($stopped.Count) {
  Write-Host "  CRM系统 已停止（PID $($stopped -join ', ')）。" -ForegroundColor Green
  Write-Host '  要重新启动双击「启动.bat」。'
} else {
  Write-Host '  服务没有在运行。' -ForegroundColor Yellow
}
Write-Host ''
if (-not $NoPause) { Read-Host '按回车关闭本窗口' }
