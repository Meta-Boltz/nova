# Nova MCP - NPX Installation Guide

This guide explains how to install and use Nova MCP via npx, making it easy to use without cloning the repository.

## 🚀 Quick Installation

### Option 1: Automatic Installation

Run the installation script:

```bash
curl -sSL https://raw.githubusercontent.com/meta-boltz/nova/main/install.sh | bash
```

### Option 2: Manual Installation

1. **Add to Cursor Configuration**

   Open your Cursor configuration file (usually `~/.cursor/config.json`) and add:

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

2. **Restart Cursor IDE**

3. **Test the Installation**

   In Cursor, try:
   ```
   /nova create react todo
   ```

## 🔧 Configuration Options

### Environment Variables

You can customize Nova's behavior with these environment variables:

- `NOVA_TASKS_DIR`: Directory where tasks are stored (default: `.cursor/tasks`)
- `NOVA_AUTO_OPEN`: Automatically open generated files (default: `true`)
- `NOVA_NOTIFICATIONS`: Show notifications (default: `true`)

### Example Configuration

```json
{
  "mcpServers": {
    "nova": {
      "command": "npx",
      "args": ["-y", "@meta-boltz/nova"],
      "env": {
        "NOVA_TASKS_DIR": "/path/to/your/tasks",
        "NOVA_AUTO_OPEN": "false",
        "NOVA_NOTIFICATIONS": "false"
      }
    }
  }
}
```

## 📋 Available Commands

Once installed, you can use these Nova commands in Cursor:

- `/nova create [project-type] [app-type]` - Create a new project
- `/nova continue planning` - Continue to planning phase
- `/nova continue tasks` - Continue to tasks phase
- `/nova continue execution` - Continue to execution phase
- `/nova status` - Check project status

## 🧪 Testing the Installation

You can test if Nova is working correctly by running:

```bash
npx -y @meta-boltz/nova
```

This will start the Nova MCP server in test mode.

## 🔄 Updating

To update to the latest version, simply restart Cursor. The npx command will automatically fetch the latest version.

## 🐛 Troubleshooting

### Common Issues

1. **"npx command not found"**
   - Install Node.js and npm: https://nodejs.org/

2. **"Permission denied"**
   - Make sure you have write permissions to the Cursor config directory

3. **"Package not found"**
   - Check your internet connection
   - Try running `npm cache clean --force`

4. **Cursor not recognizing Nova**
   - Restart Cursor IDE
   - Check that the config.json is valid JSON
   - Verify the MCP server configuration

### Getting Help

If you encounter issues:

1. Check the [troubleshooting guide](../TROUBLESHOOTING-GUIDE.md)
2. Open an issue on GitHub
3. Check the console for error messages

## 🔗 Related Documentation

- [Main README](../README.md)
- [Troubleshooting Guide](../TROUBLESHOOTING-GUIDE.md)
- [Development Guide](../DEVELOPMENT-GUIDE.md)

---

**Nova MCP** - Making project planning and execution intelligent and efficient.
