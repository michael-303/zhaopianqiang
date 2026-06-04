@echo off
chcp 65001 >nul
if not exist node_modules (
  echo Installing dependencies...
  call npm install
)
node generate_data.js
pause
