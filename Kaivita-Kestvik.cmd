@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Paigalda Node.js 22.13 voi uuem: https://nodejs.org/en/download
  pause
  exit /b 1
)
echo Ava brauseris http://127.0.0.1:3000
node server.mjs
if errorlevel 1 pause
