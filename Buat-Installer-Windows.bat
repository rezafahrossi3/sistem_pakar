@echo off
cd /d "%~dp0"
title Buat Installer Sistem Pakar Tinea

echo Membuat installer Windows...
echo.

if not exist node_modules (
  echo Menginstall dependency terlebih dahulu...
  npm install
)

npm run build
pause
