@echo off
setlocal
chcp 936 >nul
title 抽象塔防 demo - 本地运行
cd /d "%~dp0"

echo ==============================================
echo    抽象塔防 demo - 一键本地运行
echo ==============================================
echo.

rem ---------- 1. 检查 Node.js ----------
where node >nul 2>nul
if not errorlevel 1 goto node_ok

echo [提示] 未在 PATH 中找到 node，正在尝试常见安装位置...
set "NODE_DIR="
if exist "%ProgramFiles%\nodejs\node.exe" set "NODE_DIR=%ProgramFiles%\nodejs"
if not defined NODE_DIR if exist "%ProgramFiles(x86)%\nodejs\node.exe" set "NODE_DIR=%ProgramFiles(x86)%\nodejs"
if not defined NODE_DIR if exist "%LOCALAPPDATA%\Programs\nodejs\node.exe" set "NODE_DIR=%LOCALAPPDATA%\Programs\nodejs"
if not defined NODE_DIR if exist "D:\hclaw\node\node.exe" set "NODE_DIR=D:\hclaw\node"

if not defined NODE_DIR (
  echo.
  echo [错误] 未找到 Node.js，请先安装 Node.js 22.13 或更高版本。
  echo        下载地址： https://nodejs.org/
  echo        安装完成后重新运行本脚本。
  pause
  exit /b 1
)
set "PATH=%NODE_DIR%;%PATH%"

:node_ok
node --version >nul 2>nul
if errorlevel 1 (
  echo.
  echo [错误] Node.js 不可用，请检查安装。
  pause
  exit /b 1
)
echo [信息] Node.js 版本：
node --version
echo.

rem ---------- 2. 检查依赖 ----------
if exist "node_modules" goto deps_ok
echo [信息] 未检测到依赖目录，正在执行 npm install（首次运行可能需要几分钟）...
call npm install
if errorlevel 1 (
  echo.
  echo [错误] npm install 失败，请检查网络或 npm 配置。
  pause
  exit /b 1
)
:deps_ok

rem ---------- 3. 启动本地开发服务器 ----------
echo [信息] 正在启动本地开发服务器...
echo        地址： http://localhost:3000
echo        启动完成后将自动打开浏览器；若未自动打开，请手动访问上面的地址。
echo        按 Ctrl+C 可停止。
echo.

rem 后台轮询等待游戏页面就绪后自动打开默认浏览器（Vite 可能只监听 IPv6，故用 HTTP 探测 localhost）
start "" /b powershell -NoProfile -WindowStyle Hidden -Command "$ok=$false;for($i=0;$i -lt 45;$i++){try{$r=Invoke-WebRequest -Uri 'http://localhost:3000' -UseBasicParsing -TimeoutSec 3;if($r.StatusCode -eq 200){$ok=$true;break}}catch{};if(-not $ok){Start-Sleep -Seconds 2}};if($ok){Start-Process 'http://localhost:3000'}"

call npm run dev

echo.
echo [信息] 本地开发服务器已停止。
pause