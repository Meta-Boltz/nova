# Nova MCP - Windows Installation Guide

## 🪟 Windows-Specific Issues

Windows machines often have issues with npx execution due to:
- **Executable permissions** not being set correctly
- **Path resolution** problems with forward/backward slashes
- **Antivirus software** blocking execution
- **PowerShell execution policies** preventing script execution

## 🚀 Recommended Solution: Local Installation

For Windows, the **local installation method** is the most reliable:

### Step 1: Clone and Setup

```bash
# Clone the repository
git clone https://github.com/Meta-Boltz/nova.git
cd nova

# Install dependencies
npm install

# Build the project
npm run build
```

### Step 2: Configure Cursor

Open your Cursor configuration file (usually `%USERPROFILE%\.cursor\config.json`) and add:

```json
{
  "mcpServers": {
    "nova": {
      "command": "node",
      "args": ["C:/path/to/nova/dist/index.js"],
      "env": {
        "NOVA_TASKS_DIR": ".cursor/tasks",
        "NOVA_AUTO_OPEN": "true",
        "NOVA_NOTIFICATIONS": "true"
      }
    }
  }
}
```

**Important**: Replace `C:/path/to/nova/` with the actual path to your Nova installation.

### Step 3: Test the Installation

1. **Restart Cursor IDE**
2. **Check MCP settings** - should show green dot
3. **Test Nova commands**:
   ```
   /nova create react todo
   ```

## 🔧 Alternative: Windows NPX Fix

If you want to use npx, try these Windows-specific configurations:

### Option 1: Use PowerShell
```json
{
  "mcpServers": {
    "nova": {
      "command": "powershell",
      "args": ["-Command", "npx -y @meta-boltz/nova@1.0.6"],
      "env": {
        "NOVA_TASKS_DIR": ".cursor/tasks"
      }
    }
  }
}
```

### Option 2: Use cmd.exe
```json
{
  "mcpServers": {
    "nova": {
      "command": "cmd",
      "args": ["/c", "npx", "-y", "@meta-boltz/nova@1.0.6"],
      "env": {
        "NOVA_TASKS_DIR": ".cursor/tasks"
      }
    }
  }
}
```

### Option 3: Use Full Node Path
```json
{
  "mcpServers": {
    "nova": {
      "command": "C:/Program Files/nodejs/node.exe",
      "args": ["C:/Users/YourUsername/AppData/Roaming/npm/node_modules/@meta-boltz/nova/dist/index.js"],
      "env": {
        "NOVA_TASKS_DIR": ".cursor/tasks"
      }
    }
  }
}
```

## 🛠️ Windows-Specific Troubleshooting

### Fix 1: PowerShell Execution Policy
```powershell
# Run as Administrator
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Fix 2: Antivirus Whitelist
- **Add Cursor to antivirus whitelist**
- **Allow Node.js execution**
- **Temporarily disable real-time protection**

### Fix 3: File Permissions
```cmd
# Run as Administrator
icacls "C:\path\to\nova\dist\index.js" /grant Everyone:F
```

### Fix 4: Path Issues
Use **forward slashes** in paths:
```json
{
  "mcpServers": {
    "nova": {
      "command": "node",
      "args": ["C:/Users/YourUsername/Projects/nova/dist/index.js"]
    }
  }
}
```

### Fix 5: Environment Variables
```json
{
  "mcpServers": {
    "nova": {
      "command": "node",
      "args": ["C:/path/to/nova/dist/index.js"],
      "env": {
        "NODE_ENV": "production",
        "NOVA_TASKS_DIR": ".cursor/tasks"
      }
    }
  }
}
```

## 🧪 Testing on Windows

### Test 1: Manual Server Test
```cmd
cd C:\path\to\nova
node dist\index.js
```

**Expected Output:**
```
🚀 Starting Nova MCP Server...
✅ Nova MCP Server is running and ready for connections
```

### Test 2: NPX Test
```cmd
npx -y @meta-boltz/nova@1.0.6
```

### Test 3: Path Test
```cmd
dir C:\path\to\nova\dist\index.js
```

## 🔍 Common Windows Issues

### Issue 1: "Command not found"
**Solution**: Use full paths
```json
{
  "mcpServers": {
    "nova": {
      "command": "C:\\Program Files\\nodejs\\node.exe",
      "args": ["C:\\path\\to\\nova\\dist\\index.js"]
    }
  }
}
```

### Issue 2: "Permission denied"
**Solution**: Run as Administrator or fix permissions
```cmd
icacls "C:\path\to\nova\dist\index.js" /grant Everyone:F
```

### Issue 3: "File not found"
**Solution**: Check path and use forward slashes
```json
{
  "mcpServers": {
    "nova": {
      "command": "node",
      "args": ["C:/path/to/nova/dist/index.js"]
    }
  }
}
```

### Issue 4: "Execution policy"
**Solution**: Change PowerShell execution policy
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

## 🚀 Quick Windows Setup

### Method 1: Local Installation (Recommended)
```bash
# 1. Clone repository
git clone https://github.com/Meta-Boltz/nova.git
cd nova

# 2. Install and build
npm install
npm run build

# 3. Configure Cursor
# Add to %USERPROFILE%\.cursor\config.json:
{
  "mcpServers": {
    "nova": {
      "command": "node",
      "args": ["C:/full/path/to/nova/dist/index.js"]
    }
  }
}

# 4. Restart Cursor
```

### Method 2: NPX with PowerShell
```json
{
  "mcpServers": {
    "nova": {
      "command": "powershell",
      "args": ["-Command", "npx -y @meta-boltz/nova@1.0.6"]
    }
  }
}
```

## ✅ Success Indicators

When working correctly on Windows:
- ✅ **Green dot** in Cursor MCP settings
- ✅ **Nova commands work** in chat
- ✅ **No "command not found" errors**
- ✅ **Server starts without permission errors**

## 📞 Getting Help

If you're still having issues:

1. **Check Windows Event Viewer** for errors
2. **Try the local installation method**
3. **Run Cursor as Administrator**
4. **Check antivirus settings**
5. **Create an issue** on GitHub with:
   - Windows version
   - Node.js version
   - Exact error message
   - Cursor configuration

---

**Nova MCP** - Making project planning and execution intelligent and efficient.
