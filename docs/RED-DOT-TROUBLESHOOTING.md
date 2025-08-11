# Nova MCP - Red Dot Troubleshooting Guide

## 🔴 What the Red Dot Means

A **red dot** in Cursor's MCP tool settings indicates that the MCP server is **not connecting properly** or **failing to start**. This is different from the "No tools or prompts" error - this is a connection issue.

## 🔍 Common Causes

### 1. **MCP Server Not Starting**
- Missing dependencies
- Incorrect file paths
- Permission issues
- Node.js version incompatibility

### 2. **Configuration Issues**
- Wrong command/args in Cursor config
- Missing environment variables
- Invalid JSON syntax

### 3. **Network/Proxy Issues**
- Firewall blocking the connection
- Corporate proxy settings
- Network restrictions

## 🛠️ Troubleshooting Steps

### Step 1: Check Cursor Logs

1. **Open Cursor**
2. **Press `Ctrl+Shift+I`** (or `Cmd+Option+I` on Mac)
3. **Go to Console tab**
4. **Look for MCP-related errors** like:
   - "Failed to start MCP server"
   - "Connection refused"
   - "Command not found"
   - "Permission denied"

### Step 2: Test the MCP Server Manually

```bash
# Navigate to your Nova directory
cd /path/to/nova-mcp

# Test the server
node dist/index.js
```

**Expected Output:**
```
🚀 Starting Nova MCP Server...
✅ Nova MCP Server is running and ready for connections
```

### Step 3: Verify Your Cursor Configuration

Make sure your Cursor config is correct:

#### Option A: Local Installation (Recommended)
```json
{
  "mcpServers": {
    "nova": {
      "command": "node",
      "args": ["/absolute/path/to/nova-mcp/dist/index.js"],
      "env": {
        "NOVA_TASKS_DIR": ".cursor/tasks",
        "NOVA_AUTO_OPEN": "true",
        "NOVA_NOTIFICATIONS": "true"
      }
    }
  }
}
```

#### Option B: NPX Installation
```json
{
  "mcpServers": {
    "nova": {
      "command": "npx",
      "args": ["-y", "@meta-boltz/nova@1.0.6"],
      "env": {
        "NOVA_TASKS_DIR": ".cursor/tasks",
        "NOVA_AUTO_OPEN": "true",
        "NOVA_NOTIFICATIONS": "true"
      }
    }
  }
}
```

### Step 4: Common Fixes

#### Fix 1: Use Absolute Paths
```json
{
  "mcpServers": {
    "nova": {
      "command": "node",
      "args": ["C:/Projects/AI/cursor-planning-agent/nova-mcp/dist/index.js"]
    }
  }
}
```

#### Fix 2: Check File Permissions
```bash
# Make sure the file is executable
chmod +x dist/index.js

# Check if the file exists
ls -la dist/index.js
```

#### Fix 3: Verify Node.js Installation
```bash
node --version
npm --version
```

#### Fix 4: Rebuild the Project
```bash
npm install
npm run build
```

### Step 5: Test Different Configurations

#### Test 1: Minimal Configuration
```json
{
  "mcpServers": {
    "nova": {
      "command": "node",
      "args": ["/path/to/nova-mcp/dist/index.js"]
    }
  }
}
```

#### Test 2: NPX with Specific Version
```json
{
  "mcpServers": {
    "nova": {
      "command": "npx",
      "args": ["-y", "@meta-boltz/nova@1.0.6"]
    }
  }
}
```

#### Test 3: Direct Execution
```json
{
  "mcpServers": {
    "nova": {
      "command": "/usr/bin/node",
      "args": ["/path/to/nova-mcp/dist/index.js"]
    }
  }
}
```

## 🔧 Advanced Debugging

### Debug 1: Check Process
```bash
# Check if the process is running
ps aux | grep nova

# Check if the port is in use
netstat -tulpn | grep node
```

### Debug 2: Test with Different Node Versions
```bash
# Try with different Node.js versions
nvm use 18
node dist/index.js

nvm use 20
node dist/index.js
```

### Debug 3: Check System Logs
```bash
# On Windows
eventvwr.msc

# On macOS
log show --predicate 'process == "Cursor"' --last 1h

# On Linux
journalctl -f
```

## 🚀 Quick Fixes

### Fix 1: Restart Cursor
1. **Close Cursor completely**
2. **Restart Cursor**
3. **Check if the red dot is gone**

### Fix 2: Clear Cursor Cache
1. **Close Cursor**
2. **Delete Cursor cache directory**
3. **Restart Cursor**

### Fix 3: Use Local Installation
If npx isn't working, use local installation:
```json
{
  "mcpServers": {
    "nova": {
      "command": "node",
      "args": ["/path/to/nova-mcp/dist/index.js"]
    }
  }
}
```

### Fix 4: Check Antivirus/Firewall
- **Temporarily disable antivirus**
- **Check Windows Defender**
- **Allow Cursor through firewall**

## ✅ Success Indicators

When the red dot turns green, you should see:
- ✅ **Green dot** in Cursor MCP settings
- ✅ **Nova commands work** in chat
- ✅ **No errors** in Cursor console

## 📞 Getting Help

If none of these steps work:

1. **Check the console logs** for specific error messages
2. **Try the local installation** instead of npx
3. **Create an issue** on GitHub with:
   - Your Node.js version
   - Your Cursor version
   - The exact error message
   - Your Cursor configuration

## 🔗 Related Documentation

- [NPX Installation Guide](NPX-INSTALLATION.md)
- [Cursor MCP Setup Guide](CURSOR-MCP-SETUP.md)
- [User Confirmation Fix](USER-CONFIRMATION-FIX.md)

---

**Nova MCP** - Making project planning and execution intelligent and efficient.
