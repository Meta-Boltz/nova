# Nova MCP - NPX Installation Troubleshooting

If you're getting "No tools or prompts" error when using the npx installation, follow these steps:

## 🔍 Common Issues

### 1. "No tools or prompts" Error

This error typically occurs when:
- The MCP server isn't starting correctly
- The configuration is incorrect
- The package isn't published yet

### 2. "Command not found" Error

This happens when:
- Node.js/npm isn't installed
- The package name is incorrect

## 🛠️ Troubleshooting Steps

### Step 1: Verify Node.js Installation

```bash
node --version
npm --version
npx --version
```

All should return version numbers. If not, install Node.js from https://nodejs.org/

### Step 2: Test Local Installation

If the npx version isn't working, try the local installation:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Meta-Boltz/nova.git
   cd nova
   npm install
   npm run build
   ```

2. **Update your Cursor config:**
   ```json
   {
     "mcpServers": {
       "nova": {
         "command": "node",
         "args": ["/path/to/nova/dist/index.js"],
         "env": {
           "NOVA_TASKS_DIR": ".cursor/tasks",
           "NOVA_AUTO_OPEN": "true",
           "NOVA_NOTIFICATIONS": "true"
         }
       }
     }
   }
   ```

### Step 3: Test MCP Server Manually

1. **Start the server manually:**
   ```bash
   node dist/index.js
   ```

2. **You should see:**
   ```
   🚀 Starting Nova MCP Server...
   ✅ Nova MCP Server is running and ready for connections
   ```

3. **If you see errors, check:**
   - All dependencies are installed: `npm install`
   - TypeScript is compiled: `npm run build`
   - Node.js version is 18+: `node --version`

### Step 4: Verify Cursor Configuration

Make sure your Cursor config is valid JSON:

```json
{
  "mcpServers": {
    "nova": {
      "command": "npx",
      "args": ["-y", "@meta-boltz/nova"],
      "env": {
        "NOVA_TASKS_DIR": ".cursor/tasks",
        "NOVA_AUTO_OPEN": "true",
        "NOVA_NOTIFICATIONS": "true"
      }
    }
  }
}
```

### Step 5: Check Cursor Logs

1. **Open Cursor**
2. **Open Developer Tools** (Ctrl+Shift+I or Cmd+Option+I)
3. **Check the Console tab** for MCP-related errors
4. **Look for messages like:**
   - "Failed to start MCP server"
   - "No tools available"
   - "Connection refused"

## 🔧 Advanced Debugging

### Test MCP Server Response

Create a test file `test-mcp.js`:

```javascript
#!/usr/bin/env node

import { spawn } from 'child_process';

const child = spawn('node', ['dist/index.js'], {
  stdio: ['pipe', 'pipe', 'pipe']
});

child.stdout.on('data', (data) => {
  console.log('Server:', data.toString());
});

child.stderr.on('data', (data) => {
  console.log('Error:', data.toString());
});

// Send tools/list request
setTimeout(() => {
  const request = {
    jsonrpc: '2.0',
    id: 1,
    method: 'tools/list',
    params: {}
  };
  
  child.stdin.write(JSON.stringify(request) + '\n');
}, 1000);

// Kill after 5 seconds
setTimeout(() => {
  child.kill();
}, 5000);
```

Run it:
```bash
node test-mcp.js
```

You should see the server respond with the list of tools.

### Check Package Status

If using npx, verify the package exists:

```bash
npm view @meta-boltz/nova
```

If the package doesn't exist, use the local installation method.

## 🚀 Quick Fix

If you're still having issues, try this simplified configuration:

```json
{
  "mcpServers": {
    "nova": {
      "command": "node",
      "args": ["/absolute/path/to/nova/dist/index.js"]
    }
  }
}
```

Replace `/absolute/path/to/nova/` with the actual path to your Nova installation.

## 📞 Getting Help

If none of these steps work:

1. **Check the GitHub issues:** https://github.com/Meta-Boltz/nova/issues
2. **Create a new issue** with:
   - Your Node.js version
   - Your Cursor version
   - The exact error message
   - Your Cursor configuration (without sensitive data)

## ✅ Success Indicators

When Nova is working correctly, you should be able to:

1. **Use Nova commands in Cursor:**
   ```
   /nova create react todo
   /nova continue planning
   /nova continue tasks
   /nova continue execution
   ```

2. **See Nova responses** in the chat

3. **Find generated files** in `.cursor/tasks/` directory

---

**Nova MCP** - Making project planning and execution intelligent and efficient.
