# 🔧 Nova MCP Troubleshooting Guide

## 🚨 **Common Issues and Solutions**

### **Issue 1: Cursor Bypasses Nova Workflow**

**Problem**: You type `@nova create vuejs todo app` but Cursor jumps directly to code generation instead of following Nova's structured workflow.

**Symptoms**:
- Nova responds but Cursor ignores the workflow
- No `.md` files are created in `.cursor/tasks/`
- Cursor starts generating code immediately

**Solutions**:

#### **Solution A: Use Message Interceptor (Recommended)**
The improved Nova MCP now has a message interceptor that automatically creates files:

1. **Restart Cursor** to reload the updated Nova MCP
2. **Type naturally**: `@nova create vuejs todo app`
3. **Nova should automatically**:
   - Create `.cursor/tasks/vuejs-todo/requirements.md`
   - Show you the next steps
   - Guide you through the workflow

#### **Solution B: Use Explicit Commands**
If the interceptor doesn't work, use explicit Nova commands:

```bash
@Nova create task "create vuejs todo app" "vuejs-todo"
@Nova continue planning vuejs-todo
@Nova continue tasks vuejs-todo
@Nova continue execution vuejs-todo
```

#### **Solution C: Check MCP Configuration**
Verify Nova MCP is properly configured in Cursor:

1. Open Cursor settings
2. Go to Extensions → MCP
3. Ensure Nova MCP is listed and enabled
4. Check the path points to `dist/index.js`

### **Issue 2: Files Not Created**

**Problem**: Nova says it created files but they don't exist in your project.

**Solutions**:

1. **Check the correct directory**:
   ```bash
   ls -la .cursor/tasks/
   ```

2. **Verify Nova MCP is running**:
   ```bash
   node dist/index.js
   ```

3. **Check file permissions**:
   ```bash
   chmod 755 .cursor/tasks/
   ```

4. **Use absolute paths** in Nova configuration

### **Issue 3: Nova MCP Not Responding**

**Problem**: Nova doesn't respond to commands.

**Solutions**:

1. **Restart Cursor** completely
2. **Check MCP configuration** in Cursor settings
3. **Verify Nova is built**:
   ```bash
   npm run build
   ```
4. **Test Nova directly**:
   ```bash
   node test-improved-interceptor.js
   ```

### **Issue 4: Error Messages**

**Common Error**: `TypeError: fs.writeFile is not a function`

**Solution**: Update to the latest Nova MCP version that fixes fs-extra imports.

**Common Error**: `Task with ID not found`

**Solution**: Clear Nova's internal state and restart:
```bash
rm -rf .cursor/tasks/
```

## 🔄 **Message Interceptor Troubleshooting**

### **If Messages Aren't Intercepted**

1. **Check message format**:
   - Use: `@nova create vuejs todo app`
   - Not: `create vuejs todo app` (unless interceptor is configured)

2. **Verify interceptor is active**:
   - Nova should respond with "🔄 Nova Message Interceptor"
   - Look for "Intercepted and converted to" message

3. **Check Nova MCP configuration**:
   - Ensure `nova_intercept_message` tool is available
   - Verify Nova MCP is properly loaded

### **If Conversion Doesn't Work**

1. **Use explicit Nova commands**:
   ```bash
   @Nova create task "your request" "brief-name"
   ```

2. **Check brief name generation**:
   - Vue.js → `vuejs-app`
   - React → `react-app`
   - Go → `go-app`

3. **Manual brief name**:
   ```bash
   @Nova create task "your request" "custom-name"
   ```

## 🎯 **Workflow Troubleshooting**

### **Phase Transition Issues**

**Problem**: Can't move from requirements to planning phase.

**Solutions**:

1. **Use exact commands**:
   ```bash
   @Nova continue planning [brief-name]
   ```

2. **Check file exists**:
   ```bash
   ls -la .cursor/tasks/[brief-name]/requirements.md
   ```

3. **Verify brief name**:
   - Use the exact brief name from the requirements file
   - Check the file path for the correct name

### **Execution Phase Issues**

**Problem**: Tasks don't execute or show status.

**Solutions**:

1. **Check task file**:
   ```bash
   cat .cursor/tasks/[brief-name]/tasks.md
   ```

2. **Use explicit execution**:
   ```bash
   @Nova execute task [brief-name] [task-id]
   ```

3. **Check task status**:
   ```bash
   @Nova get status [brief-name]
   ```

## 🔧 **Technical Troubleshooting**

### **Build Issues**

```bash
# Clean and rebuild
rm -rf dist/
npm install
npm run build
```

### **Runtime Issues**

```bash
# Test Nova directly
node dist/index.js

# Check for errors
node test-improved-interceptor.js
```

### **Configuration Issues**

1. **Check Cursor MCP config**:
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

2. **Verify file paths**:
   - Use absolute paths
   - Check file permissions
   - Ensure directories exist

## 📋 **Debugging Steps**

### **Step 1: Verify Nova MCP**
```bash
cd nova-mcp
npm run build
node test-improved-interceptor.js
```

### **Step 2: Check Cursor Configuration**
1. Open Cursor settings
2. Go to Extensions → MCP
3. Verify Nova is listed and enabled

### **Step 3: Test Message Interceptor**
1. Type: `@nova create vuejs todo app`
2. Look for: "🔄 Nova Message Interceptor"
3. Check: `.cursor/tasks/vuejs-todo/requirements.md`

### **Step 4: Follow Workflow**
1. Review requirements file
2. Type: `@Nova continue planning vuejs-todo`
3. Check: `.cursor/tasks/vuejs-todo/plan.md`
4. Continue with: `@Nova continue tasks vuejs-todo`

## 🎉 **Success Indicators**

- ✅ Nova responds with interceptor messages
- ✅ Files are created in `.cursor/tasks/[brief-name]/`
- ✅ Nova provides clear next steps
- ✅ Phase transitions work smoothly
- ✅ Tasks execute and show status

## 🚫 **When to Use Fallback**

If Nova MCP continues to have issues:

1. **Use explicit commands** instead of natural language
2. **Create files manually** in `.cursor/tasks/[brief-name]/`
3. **Follow the workflow manually** with your own planning
4. **Use Cursor's built-in features** for code generation

---

**🎯 The improved Nova MCP with message interceptor should solve most issues automatically!**
