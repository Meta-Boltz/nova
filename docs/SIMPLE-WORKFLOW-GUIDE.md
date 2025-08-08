# 🚀 Nova Simple Workflow - Complete Guide

## 🎯 **The Problem & Solution**

**Problem**: Cursor doesn't wait for MCP responses and jumps directly to code generation.

**Solution**: **Simple Workflow** - Nova creates files immediately and gives users explicit commands to run in sequence.

## 🚀 **How to Use Nova Simple Workflow**

### **Step 1: Create Project**
```
@Nova create an authentication system using GO lang
```

**Nova Response:**
```
🚀 Nova MCP - Requirements Created

Task ID: [task-id]
Brief Name: auth-system-go

✅ File Created: .cursor/tasks/auth-system-go/requirements.md

Based on your request "@Nova create an authentication system using GO lang", I've analyzed the requirements and created a structured plan.

🎯 Key Requirements Identified:
- Go application for auth management
- User interface for core functionality
- Data persistence and state management
- Secure authentication and authorization
- Responsive design and modern UI

📋 NEXT STEPS - Run these commands in order:

1. Review requirements: Check the generated file at .cursor/tasks/auth-system-go/requirements.md

2. Continue to planning: Type exactly: @Nova continue planning auth-system-go

3. Continue to tasks: Type exactly: @Nova continue tasks auth-system-go

4. Start execution: Type exactly: @Nova continue execution auth-system-go

⚠️ IMPORTANT: Follow the steps in order. Each step creates the next file.

---
*Nova MCP Active - Follow the workflow steps*
```

### **Step 2: Continue to Planning**
```
@Nova continue planning auth-system-go
```

**Nova Response:**
```
📝 Nova MCP - Planning Created

Task: auth-system-go
Status: 📝 Planning Phase

✅ File Created: .cursor/tasks/auth-system-go/plan.md

The execution plan has been generated based on your requirements.

📋 NEXT STEPS - Run these commands in order:

1. Review plan: Check the generated file at .cursor/tasks/auth-system-go/plan.md

2. Continue to tasks: Type exactly: @Nova continue tasks auth-system-go

3. Start execution: Type exactly: @Nova continue execution auth-system-go

⚠️ IMPORTANT: Follow the steps in order. Each step creates the next file.

---
*Nova MCP Active - Follow the workflow steps*
```

### **Step 3: Continue to Tasks**
```
@Nova continue tasks auth-system-go
```

**Nova Response:**
```
📋 Nova MCP - Tasks Created

Task: auth-system-go
Status: 📋 Tasks Phase

✅ File Created: .cursor/tasks/auth-system-go/tasks.md

The executable tasks list has been generated based on your execution plan.

📋 NEXT STEPS - Run these commands in order:

1. Review tasks: Check the generated file at .cursor/tasks/auth-system-go/tasks.md

2. Start execution: Type exactly: @Nova continue execution auth-system-go

⚠️ IMPORTANT: Follow the steps in order. Each step creates the next file.

---
*Nova MCP Active - Follow the workflow steps*
```

### **Step 4: Start Execution**
```
@Nova continue execution auth-system-go
```

**Nova Response:**
```
⚡ Nova MCP - Execution Started

Task: auth-system-go
Status: ⚡ Execution Phase

Total Tasks: 8

✅ Ready to generate code based on:
- .cursor/tasks/auth-system-go/requirements.md
- .cursor/tasks/auth-system-go/plan.md
- .cursor/tasks/auth-system-go/tasks.md

Tasks queued for execution:

1. **Project Setup & Environment Configuration** ⏳
   - Initialize project structure, set up development environment, and configure essential tools
   - Estimated Time: 2-3 hours
   - Status: pending

2. **Dependencies Installation & Configuration** ⏳
   - Install required packages, configure build tools, and set up linting/testing frameworks
   - Estimated Time: 1-2 hours
   - Status: pending

[... more tasks ...]

Next Steps:
1. Tasks will be executed in dependency order
2. Each task will generate code based on the requirements
3. Task status will be updated in .cursor/tasks/auth-system-go/tasks.md
4. Monitor progress through status updates

🚀 Starting code generation now...

---
*Roles: Senior Engineer*
```

## 📋 **Available Commands**

### **Project Creation**
- `@Nova create [project description]` - Create new project and requirements

### **Workflow Progression**
- `@Nova continue planning [brief-name]` - Generate planning document
- `@Nova continue tasks [brief-name]` - Generate tasks breakdown
- `@Nova continue execution [brief-name]` - Start code generation

### **Utility Commands**
- `@Nova get status [brief-name]` - Check project status
- `@Nova list tasks` - List all active projects

## 🎯 **Key Features**

### ✅ **What Works**
- **Immediate File Creation** - Files are created instantly in `.cursor/tasks/[brief-name]/`
- **Explicit Commands** - User gets exact commands to type
- **No Waiting** - Works with Cursor's non-blocking behavior
- **Sequential Workflow** - Each step creates the next file
- **Clear Instructions** - User knows exactly what to do next

### 🚫 **What This Solves**
- **Cursor Bypass** - No more jumping to code generation
- **File Creation** - Ensures files exist in user's project
- **User Control** - User controls the workflow pace
- **Structured Planning** - Forces proper planning before coding

## 🔧 **Technical Implementation**

### **File Structure Created**
```
.cursor/tasks/[brief-name]/
├── requirements.md    # Requirements analysis
├── plan.md           # Execution plan
├── tasks.md          # Task breakdown
└── execution-*.md    # Individual task instructions
```

### **Commands Supported**
- `nova_create_task` - Creates requirements and gives next steps
- `nova_continue_planning` - Creates plan and gives next steps
- `nova_continue_tasks` - Creates tasks and gives next steps
- `nova_continue_execution` - Starts code generation
- `nova_get_status` - Check project status
- `nova_list_tasks` - List all projects

## 🚀 **Getting Started**

1. **Restart Cursor** to reload the updated Nova MCP
2. **Try the command**: `@Nova create an authentication system using GO lang`
3. **Follow the workflow** - Run each command in the order shown
4. **Review files** - Check the generated .md files at each step
5. **Continue progression** - Only proceed when you're ready

## 🎉 **Success Indicators**

- ✅ Nova responds with "NEXT STEPS - Run these commands in order:"
- ✅ Nova provides exact commands to type
- ✅ Files are created in `.cursor/tasks/[brief-name]/`
- ✅ Each step creates the next file
- ✅ User controls the workflow pace

## 🚫 **Troubleshooting**

### **If Commands Don't Work**
1. Make sure you're using the exact command format shown
2. Check that the brief-name matches exactly
3. Verify Nova MCP is properly configured in Cursor
4. Restart Cursor if needed

### **If Files Aren't Created**
1. Check the `.cursor/tasks/` directory in your project
2. Verify Nova MCP is properly configured
3. Check the console for any error messages
4. Try the command again

### **If Cursor Still Bypasses**
1. This approach doesn't try to prevent Cursor from bypassing
2. Instead, it gives you explicit commands to run
3. You control the workflow by running the commands in order
4. Each command creates the next file in the sequence

## 📋 **Example Workflow**

```
User: @Nova create an authentication system using GO lang
Nova: 🚀 Nova MCP - Requirements Created
User: @Nova continue planning auth-system-go
Nova: 📝 Nova MCP - Planning Created
User: @Nova continue tasks auth-system-go
Nova: 📋 Nova MCP - Tasks Created
User: @Nova continue execution auth-system-go
Nova: ⚡ Nova MCP - Execution Started
```

---

**🎯 The Nova Simple Workflow gives you control over the development process while working with Cursor's behavior!**
