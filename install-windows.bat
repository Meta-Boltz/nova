@echo off
echo 🚀 Nova MCP - Windows Installation Script
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is not installed. Please install npm first.
    pause
    exit /b 1
)

echo ✅ Node.js and npm found
echo.

REM Install dependencies
echo 📦 Installing dependencies...
npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo ✅ Dependencies installed successfully
echo.

REM Build the project
echo 🔨 Building Nova MCP...
npm run build
if %errorlevel% neq 0 (
    echo ❌ Failed to build Nova MCP
    pause
    exit /b 1
)

echo ✅ Nova MCP built successfully
echo.

REM Test the build
echo 🧪 Testing the build...
node dist/index.js --test
if %errorlevel% eq 0 (
    echo ✅ Build test passed
) else (
    echo ⚠️  Build test failed, but continuing...
)

echo.
echo 🎉 Nova MCP installation completed!
echo.
echo 📋 Next steps:
echo 1. Add the following to your Cursor configuration:
echo    %USERPROFILE%\.cursor\config.json
echo.
echo {
echo   "mcpServers": {
echo     "nova": {
echo       "command": "node",
echo       "args": ["%CD%\dist\index.js"],
echo       "env": {
echo         "NOVA_TASKS_DIR": ".cursor/tasks",
echo         "NOVA_AUTO_OPEN": "true",
echo         "NOVA_NOTIFICATIONS": "true"
echo       }
echo     }
echo   }
echo }
echo.
echo 2. Restart Cursor IDE
echo 3. Test with: /nova create react todo
echo.
echo 📚 For more information, see docs/WINDOWS-INSTALLATION.md
pause
