#!/bin/bash

# Nova MCP Setup Script for Cursor
# This script helps configure Nova MCP server in Cursor

echo "🚀 Nova MCP Setup for Cursor"
echo "=============================="

# Check if we're in a project directory
if [ -d ".cursor" ]; then
    echo "✅ Found .cursor directory in current project"
    
    # Create project-specific settings
    if [ ! -f ".cursor/settings.json" ]; then
        echo "📝 Creating project-specific Nova MCP configuration..."
        cp config/cursor-config-example.json .cursor/settings.json
        echo "✅ Created .cursor/settings.json"
    else
        echo "⚠️  .cursor/settings.json already exists"
        echo "   You may need to manually add Nova MCP configuration"
    fi
else
    echo "⚠️  No .cursor directory found in current project"
    echo "   Creating one with Nova MCP configuration..."
    mkdir -p .cursor
    cp config/cursor-config-example.json .cursor/settings.json
    echo "✅ Created .cursor/settings.json"
fi

# Check for global Cursor settings
CURSOR_GLOBAL_DIR=""
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    CURSOR_GLOBAL_DIR="$HOME/Library/Application Support/Cursor/User"
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
    # Linux
    CURSOR_GLOBAL_DIR="$HOME/.config/Cursor/User"
elif [[ "$OSTYPE" == "msys" ]] || [[ "$OSTYPE" == "cygwin" ]] || [[ "$OSTYPE" == "win32" ]]; then
    # Windows
    CURSOR_GLOBAL_DIR="$APPDATA/Cursor/User"
fi

if [ -n "$CURSOR_GLOBAL_DIR" ]; then
    echo ""
    echo "🌍 Global Cursor Configuration:"
    echo "   Directory: $CURSOR_GLOBAL_DIR"
    
    if [ -d "$CURSOR_GLOBAL_DIR" ]; then
        echo "✅ Global Cursor directory exists"
        
        # Check if global settings.json exists
        if [ -f "$CURSOR_GLOBAL_DIR/settings.json" ]; then
            echo "⚠️  Global settings.json already exists"
            echo "   You may need to manually add Nova MCP configuration"
        else
            echo "📝 Creating global Nova MCP configuration..."
            cp .cursor-global-settings.json "$CURSOR_GLOBAL_DIR/settings.json"
            echo "✅ Created global settings.json"
        fi
    else
        echo "⚠️  Global Cursor directory not found"
        echo "   You may need to create it manually"
    fi
fi

echo ""
echo "📋 Next Steps:"
echo "1. Restart Cursor to load the new MCP configuration"
echo "2. Test Nova MCP by typing '/nova' in Cursor"
echo "3. If '/nova' doesn't work, check Cursor's MCP status"
echo ""
echo "🔧 Manual Configuration (if needed):"
echo "   Copy the contents of config/cursor-config-example.json to:"
echo "   - .cursor/settings.json (project-specific)"
echo "   - Global Cursor settings (see above for location)"
echo ""
echo "✅ Setup complete! Restart Cursor and try '/nova'"
