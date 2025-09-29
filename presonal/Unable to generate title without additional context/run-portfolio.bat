@echo off
echo Setting up Kumar Naidu's Portfolio...
echo.

REM Add Node.js to PATH for this session
set PATH=%PATH%;C:\Program Files\nodejs

REM Check Node.js installation
echo Checking Node.js installation...
node --version
npm --version
echo.

REM Install dependencies
echo Installing dependencies...
npm install
echo.

REM Start the development server
echo Starting the development server...
echo Your portfolio will open at http://localhost:3000
npm run dev

pause
