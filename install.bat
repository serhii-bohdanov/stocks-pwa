@echo off
echo Installing Stocks PWA...
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo Node.js is not installed. Please install Node.js 18+ from https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js version:
node --version

REM Check if Angular CLI is installed globally
ng version >nul 2>&1
if errorlevel 1 (
    echo Installing Angular CLI globally...
    npm install -g @angular/cli
)

echo.
echo Installing project dependencies...
npm install

echo.
echo Installation complete!
echo.
echo To start the development server, run:
echo   npm start
echo.
echo To build for production, run:
echo   npm run build
echo.
pause

