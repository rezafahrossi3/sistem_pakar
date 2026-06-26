@echo off
cd /d "%~dp0"
title Sistem Pakar Tinea

if exist "node_modules\electron" (
  npm start
) else (
  echo node_modules Electron belum ada.
  echo Membuka versi HTML langsung...
  start "" "%~dp0src\index.html"
)

pause
