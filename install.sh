#!/bin/bash

# Nova MCP Installation Script
echo "🚀 Installing Nova MCP..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ Node.js and npm found"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"

# Build the project
echo "🔨 Building Nova MCP..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Failed to build Nova MCP"
    exit 1
fi

echo "✅ Nova MCP built successfully"

# Create .cursor directory if it doesn't exist
if [ ! -d ".cursor" ]; then
    echo "📁 Creating .cursor directory..."
    mkdir -p .cursor
fi

# Create tasks directory if it doesn't exist
if [ ! -d ".cursor/tasks" ]; then
    echo "📁 Creating .cursor/tasks directory..."
    mkdir -p .cursor/tasks
fi

echo "✅ Directories created"

# Test the build
echo "🧪 Testing the build..."
node dist/index.js --test

if [ $? -eq 0 ]; then
    echo "✅ Build test passed"
else
    echo "⚠️  Build test failed, but continuing..."
fi

echo ""
echo "🎉 Nova MCP installation completed!"
echo ""
echo "📋 Next steps:"
echo "1. Add the following to your Cursor MCP configuration:"
echo "   {"
echo "     \"mcpServers\": {"
echo "       \"nova\": {"
echo "         \"command\": \"node\","
echo "         \"args\": [\"$(pwd)/dist/index.js\"],"
echo "         \"env\": {}"
echo "       }"
echo "     }"
echo "   }"
echo ""
echo "2. Restart Cursor"
echo ""
echo "3. Use @Nova in Cursor chat to start planning your projects!"
echo ""
echo "📚 For more information, see README.md"





