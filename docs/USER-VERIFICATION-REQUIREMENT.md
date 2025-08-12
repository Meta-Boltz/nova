# 🚀 **User Verification Requirement - Nova MCP Workflow**

## **📋 Critical Requirement Implemented**

**After the main flow is executed** (requirements, plan, tasks are created), Nova **MUST always inform the user to verify them and wait for user's permission before jumping into generated code**. This step is **MANDATORY and NEVER SKIPPED**.

## **⚠️ Why This Is Critical**

### **1. Quality Assurance**
- Ensures user understands what will be implemented
- Prevents misunderstandings and incorrect implementations
- Allows user to refine requirements before coding begins

### **2. User Control**
- User maintains control over the development process
- User can modify requirements, plan, or tasks before execution
- Prevents unwanted or unexpected code generation

### **3. Workflow Integrity**
- Maintains the systematic approach of Nova MCP
- Ensures each phase is properly validated
- Prevents skipping important planning steps

## **🔧 Implementation Details**

### **Updated Methods**

#### **1. `handleContinueExecution` Method**
- **Before**: Allowed immediate code generation
- **After**: **MANDATORY user verification required**
- **Enforcement**: Cannot proceed without explicit user confirmation

#### **2. `handleGenerateUITests` Method**
- **Before**: Focused on workflow guidance
- **After**: **Emphasizes verification after each phase**
- **Enforcement**: Phase-by-phase verification required

#### **3. Help Text Updates**
- **Before**: Basic workflow explanation
- **After**: **Clear verification requirements and process**
- **Enforcement**: Consistent messaging across all help sections

## **📋 Verification Process (Mandatory)**

### **Phase 1: Requirements Verification**
**After creating requirements.md:**
- Ask user to review requirements thoroughly
- Wait for user confirmation
- Only proceed after explicit approval

### **Phase 2: Planning Verification**
**After creating plan.md:**
- Ask user to review execution plan
- Wait for user confirmation
- Only proceed after explicit approval

### **Phase 3: Tasks Verification**
**After creating tasks.md:**
- Ask user to review task breakdown
- Wait for user confirmation
- Only proceed after explicit approval

### **Phase 4: Execution (After Verification)**
**ONLY after all verifications:**
- Begin code generation
- Follow verified requirements, plan, and tasks
- Implement systematically

## **🎯 User Confirmation Examples**

### **Required User Responses**
Users must respond with clear confirmation like:
- "I have reviewed and approved all documents, proceed with implementation"
- "Requirements, plan, and tasks are verified, start coding"
- "All documents are approved, begin implementation"

### **Verification Language**
- "I have reviewed and approved the requirements, proceed to planning"
- "Plan is verified and approved, continue to tasks"
- "Tasks are verified and approved, proceed to execution"

## **⚠️ What Nova MUST Do**

### **1. Ask for Verification**
- Explicitly request user to review each document
- Provide clear instructions on what to verify
- Ask for specific confirmation

### **2. Wait for Response**
- **DO NOT proceed** until user responds
- **DO NOT assume** user has reviewed documents
- **DO NOT start coding** without permission

### **3. Enforce Verification**
- Prohibit skipping verification steps
- Require explicit permission before proceeding
- Maintain workflow integrity

## **❌ What Nova MUST NOT Do**

### **1. Skip Verification**
- **NEVER skip** user verification step
- **NEVER assume** user approval
- **NEVER proceed** without confirmation

### **2. Start Coding Prematurely**
- **DO NOT start coding** before verification
- **DO NOT generate files** without permission
- **DO NOT implement** without approval

### **3. Assume Understanding**
- **DO NOT assume** user understands requirements
- **DO NOT assume** user approves plan
- **DO NOT assume** user accepts tasks

## **🔍 Technical Implementation**

### **Updated Response Content**
All execution phase responses now include:
- **⚠️ CRITICAL: User Verification Required Before Code Generation**
- **MANDATORY STEP - NEVER SKIP**
- Clear verification instructions
- Explicit waiting requirements
- Prohibition of proceeding without confirmation

### **Language Enforcement**
- Strong mandatory language: "MUST", "REQUIRED", "NEVER SKIP"
- Warning symbols: ⚠️
- Clear prohibition: "DO NOT", "FORBIDDEN", "PROHIBITED"
- Explicit waiting: "WAIT", "PAUSE", "HOLD"

## **📚 Usage Examples**

### **Complete Workflow with Verification**
```bash
# Phase 1: Requirements
/nova create ui test generation requirements
# ⚠️ WAIT for user verification

# Phase 2: Planning (after user verifies requirements)
/nova continue planning for ui-test-generation
# ⚠️ WAIT for user verification

# Phase 3: Tasks (after user verifies plan)
/nova continue tasks for ui-test-generation
# ⚠️ WAIT for user verification

# Phase 4: Execution (after user verifies tasks)
/nova continue execution for ui-test-generation
# ✅ Now can proceed with code generation
```

### **User Verification Responses**
```bash
# After requirements phase:
"I have reviewed and approved the requirements, proceed to planning"

# After planning phase:
"Plan is verified and approved, continue to tasks"

# After tasks phase:
"Tasks are verified and approved, proceed to execution"
```

## **🧪 Testing**

### **Test Files Created**
- `test/test-user-verification-requirement.js` - Verifies verification enforcement

### **Test Coverage**
- ✅ Execution phase verification requirement
- ✅ UI test generation verification emphasis
- ✅ Help text verification requirement
- ✅ Verification mandatory status

## **📈 Benefits**

### **For Users**
1. **Control**: Maintains control over development process
2. **Quality**: Ensures understanding before implementation
3. **Flexibility**: Can modify requirements before coding
4. **Confidence**: Knows exactly what will be implemented

### **For Developers**
1. **Reliability**: Prevents incorrect implementations
2. **Communication**: Clear user requirements and expectations
3. **Workflow**: Maintains systematic development approach
4. **Quality**: Ensures user satisfaction with final product

## **🎯 Summary**

The **User Verification Requirement** has been **completely implemented** to ensure:

1. **✅ MANDATORY verification** after each phase (requirements → plan → tasks)
2. **✅ User must explicitly confirm** before proceeding to next phase
3. **✅ Code generation prohibited** until all verifications complete
4. **✅ Workflow integrity maintained** throughout development process
5. **✅ User control preserved** over development decisions

**Result**: Nova MCP now **always requires user verification** before proceeding to code generation, ensuring quality, control, and systematic development approach.

---

*Generated by Nova MCP - User Verification Requirement Documentation*
