#!/bin/bash

# Nova MCP Installation Script
echo "🚀 Installing Nova MCP..."

# Check if Cursor config directory exists
CURSOR_CONFIG_DIR="$HOME/.cursor"
if [ ! -d "$CURSOR_CONFIG_DIR" ]; then
    echo "Creating Cursor config directory..."
    mkdir -p "$CURSOR_CONFIG_DIR"
fi

# Check if config.json exists
CONFIG_FILE="$CURSOR_CONFIG_DIR/config.json"
if [ ! -f "$CONFIG_FILE" ]; then
    echo "Creating Cursor config file..."
    echo '{}' > "$CONFIG_FILE"
fi

# Create backup of existing config
BACKUP_FILE="$CURSOR_CONFIG_DIR/config.json.backup.$(date +%Y%m%d_%H%M%S)"
cp "$CONFIG_FILE" "$BACKUP_FILE"
echo "Backup created: $BACKUP_FILE"

# Add Nova MCP configuration
echo "Adding Nova MCP configuration..."

# Check if jq is available for JSON manipulation
if command -v jq &> /dev/null; then
    # Use jq to safely add the configuration
    jq '.mcpServers.nova = {
        "command": "npx",
        "args": ["-y", "@meta-boltz/nova"],
        "env": {
            "NOVA_TASKS_DIR": ".cursor/tasks",
            "NOVA_AUTO_OPEN": "true",
            "NOVA_NOTIFICATIONS": "true"
        }
    }' "$CONFIG_FILE" > "$CONFIG_FILE.tmp" && mv "$CONFIG_FILE.tmp" "$CONFIG_FILE"
else
    echo "Warning: jq not found. Please manually add the following to your Cursor config:"
    echo ""
    echo '  "mcpServers": {'
    echo '    "nova": {'
    echo '      "command": "npx",'
    echo '      "args": ["-y", "@meta-boltz/nova"],'
    echo '      "env": {'
    echo '        "NOVA_TASKS_DIR": ".cursor/tasks",'
    echo '        "NOVA_AUTO_OPEN": "true",'
    echo '        "NOVA_NOTIFICATIONS": "true"'
    echo '      }'
    echo '    }'
    echo '  }'
    echo ""
fi

echo "✅ Nova MCP installation complete!"
echo ""
echo "Next steps:"
echo "1. Restart Cursor IDE"
echo "2. Test the installation by running: /nova create react todo"
echo ""
echo "For more information, visit: https://github.com/meta-boltz/nova"





