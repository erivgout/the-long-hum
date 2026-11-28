@echo off
rem Hosts THE LONG HUM for you and your Tailscale friends.
title THE LONG HUM - server
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Hosting needs Node.js. Install it from https://nodejs.org and run this again.
  pause
  exit /b 1
)
if not exist "node_modules\ws" (
  echo First run: installing what the server needs...
  call npm install
)
if not exist "dist\game.js" call npm run build
node "server\server.js" %*
pause
