@echo off
title Mind & Manas Orientation Portal
cd /d "%~dp0"
where python >nul 2>nul
if %errorlevel%==0 (
  start "" "http://127.0.0.1:8765/#home"
  python server.py
) else (
  start "" "index.html"
)
