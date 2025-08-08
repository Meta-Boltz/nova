# 🎯 Nova MCP - Cursor-Guided Approach

## Overview

The new Nova MCP approach is **Cursor-Guided**, meaning Nova tells Cursor to create files instead of trying to create them itself. This eliminates file system errors and provides a more reliable workflow.

## How It Works

### 1. **Requirements Phase**
When you type `@nova create vuejs todo app`:

✅ **Nova will**:
- Extract project type (`vuejs`) and app type (`todo`)
- Generate brief name (`vuejs-todo`)
- Create requirements content
- Tell Cursor exactly what file to create

✅ **Cursor will**:
- Create `.cursor/tasks/vuejs-todo/requirements.md`
- Fill it with the generated content
- Show you the next steps

### 2. **Planning Phase**
When you type `@Nova continue planning`:

✅ **Nova will**:
- Generate planning content
- Tell Cursor to create `plan.md`

✅ **Cursor will**:
- Create `.cursor/tasks/vuejs-todo/plan.md`
- Fill it with the planning content

### 3. **Tasks Phase**
When you type `@Nova continue tasks`:

✅ **Nova will**:
- Generate tasks list
- Tell Cursor to create `tasks.md`

✅ **Cursor will**:
- Create `.cursor/tasks/vuejs-todo/tasks.md`
- Fill it with the tasks list

### 4. **Execution Phase**
When you type `@Nova continue execution`:

✅ **Nova will**:
- Reference all the planning files
- Tell Cursor to generate the complete code

✅ **Cursor will**:
- Read the planning files
- Generate the complete project code

## Benefits

🚀 **No More File System Errors**
- No `fs.writeFile is not a function` errors
- No permission issues
- No import problems

🎯 **Clear Step-by-Step Guidance**
- Nova tells you exactly what to do
- Each step is clearly defined
- No confusion about next steps

📁 **Reliable File Creation**
- Cursor handles all file operations
- Files are created in the right location
- Content is properly formatted

🔄 **Better Error Handling**
- If something goes wrong, it's clear what happened
- Easy to retry individual steps
- No lost work

## Usage Example

```bash
# 1. Start a new project
@nova create vuejs todo app

# 2. Continue to planning (after creating requirements.md)
@Nova continue planning

# 3. Continue to tasks (after creating plan.md)
@Nova continue tasks

# 4. Start execution (after creating tasks.md)
@Nova continue execution
```

## File Structure Created

```
.cursor/tasks/vuejs-todo/
├── requirements.md  # Project requirements
├── plan.md         # Implementation plan
└── tasks.md        # Task breakdown
```

## Troubleshooting

### If Nova doesn't respond:
1. Restart Cursor completely
2. Check your MCP configuration
3. Try the command again

### If files aren't created:
1. Make sure you're in the right directory
2. Check that Cursor has write permissions
3. Try creating the files manually using Nova's instructions

### If you get errors:
1. Follow Nova's exact instructions
2. Create files exactly as specified
3. Use the exact command format shown

## Key Differences from Old Approach

| Old Approach | New Cursor-Guided Approach |
|-------------|---------------------------|
| Nova tries to create files | Nova tells Cursor to create files |
| File system errors common | No file system errors |
| Complex error handling | Simple, clear instructions |
| Hard to debug | Easy to follow and debug |
| Permission issues | Cursor handles permissions |

---

*This approach is much more reliable and user-friendly!* 🎉


