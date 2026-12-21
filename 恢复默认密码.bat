@echo off
chcp 65001 >nul
cd /d "%~dp0"
set "NODE=%~dp0runtime\node\node.exe"
if not exist "%NODE%" (
  where node >nul 2>nul
  if errorlevel 1 (
    echo [ERROR] Node runtime not found: runtime\node\node.exe
    pause
    exit /b 1
  )
  set "NODE=node"
)
"%NODE%" "%~dp0tools\reset-password.js" admin admin
echo.
pause