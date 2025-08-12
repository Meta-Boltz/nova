@echo off
REM Nova MCP Setup Script for Cursor (Windows)
REM This script helps configure Nova MCP server in Cursor

echo 🚀 Nova MCP Setup for Cursor
echo ==============================

REM Check if we're in a project directory
if exist ".cursor" (
    echo ✅ Found .cursor directory in current project
    
    REM Create project-specific settings
    if not exist ".cursor\settings.json" (
        echo 📝 Creating project-specific Nova MCP configuration...
        copy "config\cursor-config-example.json" ".cursor\settings.json" >nul
        echo ✅ Created .cursor\settings.json
    ) else (
        echo ⚠️  .cursor\settings.json already exists
        echo    You may need to manually add Nova MCP configuration
    )
) else (
    echo ⚠️  No .cursor directory found in current project
    echo    Creating one with Nova MCP configuration...
    mkdir ".cursor" 2>nul
    copy "config\cursor-config-example.json" ".cursor\settings.json" >nul
    echo ✅ Created .cursor\settings.json
)

REM Check for global Cursor settings (Windows)
set "CURSOR_GLOBAL_DIR=%APPDATA%\Cursor\User"

echo.
echo 🌍 Global Cursor Configuration:
echo    Directory: %CURSOR_GLOBAL_DIR%

if exist "%CURSOR_GLOBAL_DIR%" (
    echo ✅ Global Cursor directory exists
    
    REM Check if global settings.json exists
    if exist "%CURSOR_GLOBAL_DIR%\settings.json" (
        echo ⚠️  Global settings.json already exists
        echo    You may need to manually add Nova MCP configuration
    ) else (
        echo 📝 Creating global Nova MCP configuration...
        copy ".cursor-global-settings.json" "%CURSOR_GLOBAL_DIR%\settings.json" >nul
        echo ✅ Created global settings.json
    )
) else (
    echo ⚠️  Global Cursor directory not found
    echo    You may need to create it manually
)

echo.
echo 📋 Next Steps:
echo 1. Restart Cursor to load the new MCP configuration
echo 2. Test Nova MCP by typing '/nova' in Cursor
echo 3. If '/nova' doesn't work, check Cursor's MCP status
echo.
echo 🔧 Manual Configuration (if needed):
echo    Copy the contents of config\cursor-config-example.json to:
echo    - .cursor\settings.json (project-specific)
echo    - Global Cursor settings: %CURSOR_GLOBAL_DIR%\settings.json
echo.
echo ✅ Setup complete! Restart Cursor and try '/nova'
pause
