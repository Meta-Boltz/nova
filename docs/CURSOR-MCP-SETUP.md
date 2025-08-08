# Nova MCP - Cursor Setup Guide

This guide will help you set up Nova MCP with Cursor IDE and resolve the "No tools or prompts" error.

## ✅ Verified Working Configuration

The Nova MCP server is working correctly (as verified by our tests). The issue is likely with the Cursor configuration or npx execution.

## 🚀 Quick Setup (Recommended)

### Option 1: Local Installation (Most Reliable)

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Meta-Boltz/nova.git
   cd nova
   npm install
   npm run build
   ```

2. **Update your Cursor configuration:**
   
   Open your Cursor configuration file (usually `~/.cursor/config.json`) and add:

   ```json
   {
     "mcpServers": {
       "nova": {
         "command": "node",
         "args": ["/absolute/path/to/nova/dist/index.js"],
         "env": {
           "NOVA_TASKS_DIR": ".cursor/tasks",
           "NOVA_AUTO_OPEN": "true",
           "NOVA_NOTIFICATIONS": "true"
         }
       }
     }
   }
   ```

   **Replace `/absolute/path/to/nova/`** with the actual path to your Nova installation.

3. **Restart Cursor IDE**

4. **Test the installation:**
   ```
   /nova create react todo
   ```

### Option 2: NPX Installation (Alternative)

If you want to use the npx method, try this configuration:

```json
{
  "mcpServers": {
    "nova": {
      "command": "npx",
      "args": ["-y", "@meta-boltz/nova@1.0.2"],
      "env": {
        "NOVA_TASKS_DIR": ".cursor/tasks",
        "NOVA_AUTO_OPEN": "true",
        "NOVA_NOTIFICATIONS": "true"
      }
    }
  }
}
```

## 🔧 Troubleshooting

### If you still get "No tools or prompts":

1. **Check Cursor logs:**
   - Open Cursor
   - Press `Ctrl+Shift+I` (or `Cmd+Option+I` on Mac)
   - Go to Console tab
   - Look for MCP-related errors

2. **Test the MCP server manually:**
   ```bash
   cd nova
   node dist/index.js
   ```
   You should see: `🚀 Starting Nova MCP Server...`

3. **Verify your configuration:**
   - Make sure the path in your Cursor config is correct
   - Ensure the `dist/index.js` file exists
   - Check that Node.js is installed and working

4. **Try the simplified configuration:**
   ```json
   {
     "mcpServers": {
       "nova": {
         "command": "node",
         "args": ["/path/to/nova/dist/index.js"]
       }
     }
   }
   ```

### Common Issues:

1. **"Command not found"**
   - Make sure Node.js is installed: `node --version`
   - Verify the path to `dist/index.js` is correct

2. **"Permission denied"**
   - Make sure you have read permissions for the Nova directory
   - Try running Cursor as administrator (Windows)

3. **"No tools or prompts"**
   - This usually means Cursor can't start the MCP server
   - Check the Cursor console for specific error messages
   - Try the local installation method instead of npx

## 🧪 Testing Your Setup

Once configured, test with these Nova commands:

```
/nova create react todo
/nova continue planning
/nova continue tasks
/nova continue execution
```

You should see Nova responses and generated files in `.cursor/tasks/`.

## 📋 Configuration Options

### Environment Variables

You can customize Nova's behavior:

- `NOVA_TASKS_DIR`: Directory for task files (default: `.cursor/tasks`)
- `NOVA_AUTO_OPEN`: Auto-open generated files (default: `true`)
- `NOVA_NOTIFICATIONS`: Show notifications (default: `true`)

### Example Configuration

```json
{
  "mcpServers": {
    "nova": {
      "command": "node",
      "args": ["/path/to/nova/dist/index.js"],
      "env": {
        "NOVA_TASKS_DIR": "/custom/tasks/path",
        "NOVA_AUTO_OPEN": "false",
        "NOVA_NOTIFICATIONS": "false"
      }
    }
  }
}
```

## 🆘 Getting Help

If you're still having issues:

1. **Check the troubleshooting guide:** `docs/TROUBLESHOOTING-NPX.md`
2. **Test the MCP server:** `npm run test:mcp`
3. **Create an issue on GitHub:** https://github.com/Meta-Boltz/nova/issues

## ✅ Success Indicators

When Nova is working correctly, you should:

1. **See Nova responses** in Cursor chat
2. **Find generated files** in `.cursor/tasks/` directory
3. **Be able to use Nova commands** like `/nova create react todo`

---

**Nova MCP** - Making project planning and execution intelligent and efficient.
