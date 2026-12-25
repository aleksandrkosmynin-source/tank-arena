@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ======================================
echo       TANK ARENA - EXE BUILDER
echo ======================================
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js не найден. Установи LTS-версию с https://nodejs.org/ и запусти файл снова.
  pause
  exit /b 1
)
echo Установка компонентов Electron...
call npm install
if errorlevel 1 goto failed
echo Сборка Windows EXE...
call npm run dist
if errorlevel 1 goto failed
echo.
echo Готово! EXE-файлы находятся в папке dist.
explorer "%~dp0dist"
pause
exit /b 0
:failed
echo.
echo Сборка не удалась. Проверь подключение к интернету и сообщения выше.
pause
exit /b 1
