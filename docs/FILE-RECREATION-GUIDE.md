# 🚀 Nova MCP - File Recreation & Recovery Guide

## 🎯 **Problem Solved**

**Issue**: Sometimes when the requirements, plan, and tasks markdown files are created and if users delete them, Nova would not recreate these files, causing the workflow to fail.

**Solution**: Nova now automatically detects missing files and recreates them before proceeding with each phase, ensuring the workflow can continue seamlessly.

## ✅ **What's New**

### **1. Automatic File Existence Checking**
- Nova checks if required files exist before each phase
- Detects missing `requirements.md`, `plan.md`, and `tasks.md` files
- Provides clear feedback about what files are missing

### **2. Intelligent File Recreation**
- Automatically recreates missing files with appropriate content
- Maintains workflow continuity without user intervention
- Generates sensible fallback content based on available information

### **3. Enhanced User Experience**
- Clear notifications when files are recreated
- Detailed information about what was recreated
- Options to continue or review recreated files

## 🔧 **How It Works**

### **Phase 1: Requirements Phase**
```
@nova create react todo app
```
**What Nova Does**:
1. Creates `.cursor/tasks/react-todo/requirements.md`
2. Generates comprehensive requirements content
3. Provides next steps for planning phase

**If Files Are Deleted**:
- Nova detects missing `requirements.md`
- Automatically recreates it with the original content
- Continues with the workflow

### **Phase 2: Planning Phase**
```
@nova continue planning
```
**What Nova Does**:
1. Checks if `requirements.md` exists
2. If missing, recreates it automatically
3. Creates `.cursor/tasks/react-todo/plan.md`
4. Generates execution plan based on requirements

**If Files Are Deleted**:
- Nova detects missing files
- Recreates `requirements.md` if needed
- Creates `plan.md` with appropriate content
- Shows which files were recreated

### **Phase 3: Tasks Phase**
```
@nova continue tasks
```
**What Nova Does**:
1. Checks if `requirements.md` and `plan.md` exist
2. Recreates any missing files automatically
3. Creates `.cursor/tasks/react-todo/tasks.md`
4. Generates task breakdown based on plan

**If Files Are Deleted**:
- Nova detects and recreates all missing files
- Ensures all prerequisites are available
- Continues with task generation

### **Phase 4: Execution Phase**
```
@nova continue execution
```
**What Nova Does**:
1. Checks all required files exist
2. Recreates any missing files automatically
3. Provides implementation guidance
4. References all planning documents

**If Files Are Deleted**:
- Nova recreates entire project structure
- Ensures all planning documents are available
- Provides complete context for implementation

## 🆕 **New Commands**

### **File Check Command**
```
@nova check files [brief-name]
```
**Purpose**: Manually check file status and see what's missing
**Response**: Shows which files exist and which are missing
**Use Case**: When you want to verify file status without proceeding to next phase

**Example Response**:
```
📋 **Nova Translator - File Check for react-todo**

✅ **All required files for react-todo exist.**

**Files Found:**
- `requirements.md`
- `plan.md`
- `tasks.md`

**Next Steps:**
- No files to recreate.
```

## 📊 **File Recreation Examples**

### **Scenario 1: All Files Deleted**
**User Action**: Deletes entire `.cursor/tasks/react-todo/` directory
**Nova Response**: 
```
⚠️ **Files Recreated**: The following files were missing and have been recreated:
- `requirements.md`
- `plan.md`
- `tasks.md`
```

### **Scenario 2: Partial File Deletion**
**User Action**: Deletes only `plan.md` and `tasks.md`
**Nova Response**:
```
⚠️ **Files Recreated**: The following files were missing and have been recreated:
- `plan.md`
- `tasks.md`
```

### **Scenario 3: No Files Missing**
**User Action**: All files exist
**Nova Response**: No recreation message, proceeds normally

## 🛡️ **Error Handling**

### **File Recreation Failures**
If Nova encounters errors while recreating files:
- Shows specific error messages
- Continues with available files when possible
- Provides clear guidance on next steps

**Example Error Response**:
```
⚠️ **Files Recreated**: The following files were missing and have been recreated:
- `requirements.md`

❌ **Errors**: Failed to recreate plan.md: Permission denied
```

### **Recovery Options**
When errors occur:
1. **Manual Recreation**: User can manually create missing files
2. **Retry Command**: Use the same command again
3. **File Check**: Use `@nova check files` to diagnose issues
4. **Status Check**: Use `@nova status` to see current state

## 🔄 **Workflow Continuity**

### **Before (Files Could Break Workflow)**
```
User: @nova continue planning
Nova: ❌ Error: requirements.md not found
Workflow: ❌ BROKEN - User must manually recreate files
```

### **After (Automatic Recovery)**
```
User: @nova continue planning
Nova: ⚠️ Files Recreated: requirements.md was missing and has been recreated
Nova: 📋 Planning Phase - Plan file created successfully
Workflow: ✅ CONTINUES - User can proceed normally
```

## 🧪 **Testing the Feature**

### **Manual Test**
1. Create a project: `@nova create react todo app`
2. Delete some files manually
3. Try to continue: `@nova continue planning`
4. Observe automatic file recreation

### **Automated Test**
Run the test file:
```bash
node test/test-file-recreation.js
```

**Test Coverage**:
- ✅ Initial file creation
- ✅ File deletion and recreation
- ✅ Partial file recreation
- ✅ Error handling

## 📋 **Best Practices**

### **For Users**
1. **Don't Worry About File Deletion**: Nova will handle it automatically
2. **Use File Check Command**: `@nova check files` to verify status
3. **Review Recreated Content**: Ensure it matches your expectations
4. **Report Issues**: If recreation fails, check permissions and try again

### **For Developers**
1. **File Existence Checks**: Always check before reading files
2. **Graceful Degradation**: Provide fallback content when possible
3. **User Feedback**: Clearly communicate what was recreated
4. **Error Handling**: Handle recreation failures gracefully

## 🚀 **Benefits Achieved**

✅ **Workflow Resilience**
- No more broken workflows due to deleted files
- Automatic recovery from file system issues
- Seamless continuation of development process

✅ **Better User Experience**
- Clear feedback about file status
- Automatic problem resolution
- Reduced user frustration and confusion

✅ **Developer Productivity**
- No time lost to file recreation issues
- Focus on development, not file management
- Consistent project structure maintenance

✅ **System Reliability**
- Robust error handling and recovery
- Graceful degradation when issues occur
- Maintains data integrity across phases

## 🔮 **Future Enhancements**

### **Planned Features**
- **Backup and Restore**: Automatic backups before file operations
- **Version History**: Track changes to planning documents
- **Conflict Resolution**: Handle concurrent file modifications
- **Smart Content Merging**: Preserve user modifications when recreating

### **User Requests**
- **Custom Templates**: User-defined file templates
- **File Validation**: Check file content integrity
- **Sync Options**: Synchronize files across environments
- **Export/Import**: Backup and restore entire project structures

---

## 📚 **Related Documentation**

- [CURSOR-GUIDED-GUIDE.md](./CURSOR-GUIDED-GUIDE.md) - How Nova works with Cursor
- [SIMPLE-WORKFLOW-GUIDE.md](./SIMPLE-WORKFLOW-GUIDE.md) - Complete workflow overview
- [TROUBLESHOOTING-GUIDE.md](./TROUBLESHOOTING-GUIDE.md) - Common issues and solutions

---

*Generated by Nova MCP - File Recreation Guide*
*Last Updated: ${new Date().toISOString()}*
