#!/bin/bash

# Nova MCP Publish Script

echo "🚀 Publishing Nova MCP to npm..."

# Check if we're logged into npm
if ! npm whoami &> /dev/null; then
    echo "❌ Not logged into npm. Please run 'npm login' first."
    exit 1
fi

# Build the project
echo "🔨 Building project..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed"
    exit 1
fi

# Check if dist/index.js exists and is executable
if [ ! -f "dist/index.js" ]; then
    echo "❌ dist/index.js not found. Build may have failed."
    exit 1
fi

# Make the dist/index.js executable
chmod +x dist/index.js

# Publish to npm
echo "📦 Publishing to npm..."
npm publish --access public

if [ $? -eq 0 ]; then
    echo "✅ Successfully published @meta-boltz/nova to npm!"
    echo ""
    echo "Users can now install it with:"
    echo "npx -y @meta-boltz/nova"
    echo ""
    echo "Or add to Cursor config:"
    echo '{'
    echo '  "mcpServers": {'
    echo '    "nova": {'
    echo '      "command": "npx",'
    echo '      "args": ["-y", "@meta-boltz/nova"]'
    echo '    }'
    echo '  }'
    echo '}'
else
    echo "❌ Failed to publish to npm"
    exit 1
fi
