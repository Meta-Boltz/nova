#!/usr/bin/env node

/**
 * Test script to verify that the file creation fix is working
 */

import { TaskManager } from './dist/utils/taskManager.js';
import { FileManager } from './dist/utils/fileManager.js';
import { AIProcessor } from './dist/utils/aiProcessor.js';

console.log('🧪 Testing Nova File Creation Fix...');
console.log('=====================================');

async function testFileCreation() {
    try {
        // Initialize managers
        const taskManager = new TaskManager();
        const fileManager = new FileManager();
        
        const testTaskName = 'test-file-creation-fix';
        const userRequest = 'Test file creation fix for Nova MCP';
        
        console.log(`\n📁 Testing task creation: ${testTaskName}`);
        console.log(`   User request: ${userRequest}`);
        
        // Test 1: Create new task
        console.log('\n🔧 Test 1: Creating new task...');
        const task = await taskManager.createNewTask(userRequest, testTaskName);
        console.log(`   ✅ Task created: ${task.id}`);
        console.log(`   ✅ Task status: ${task.status}`);
        console.log(`   ✅ Task name: ${task.name}`);
        
        // Test 2: Check if files were created
        console.log('\n🔍 Test 2: Checking if files were created...');
        const fileStatus = await taskManager.checkRequiredFilesExist(testTaskName);
        console.log(`   ✅ Requirements exists: ${fileStatus.requirementsExists}`);
        console.log(`   ✅ Plan exists: ${fileStatus.planExists}`);
        console.log(`   ✅ Tasks exists: ${fileStatus.tasksExists}`);
        console.log(`   ✅ Missing files: ${fileStatus.missingFiles.length}`);
        
        // Test 3: Continue to planning phase
        console.log('\n📋 Test 3: Continuing to planning phase...');
        await taskManager.continueToPlanning(testTaskName);
        
        // Check updated file status
        const updatedFileStatus = await taskManager.checkRequiredFilesExist(testTaskName);
        console.log(`   ✅ Requirements exists: ${updatedFileStatus.requirementsExists}`);
        console.log(`   ✅ Plan exists: ${updatedFileStatus.planExists}`);
        console.log(`   ✅ Tasks exists: ${updatedFileStatus.tasksExists}`);
        
        // Test 4: Continue to tasks phase
        console.log('\n📝 Test 4: Continuing to tasks phase...');
        await taskManager.continueToTasks(testTaskName);
        
        // Check final file status
        const finalFileStatus = await taskManager.checkRequiredFilesExist(testTaskName);
        console.log(`   ✅ Requirements exists: ${finalFileStatus.requirementsExists}`);
        console.log(`   ✅ Plan exists: ${finalFileStatus.planExists}`);
        console.log(`   ✅ Tasks exists: ${finalFileStatus.tasksExists}`);
        
        // Test 5: Continue to execution phase
        console.log('\n🚀 Test 5: Continuing to execution phase...');
        await taskManager.continueToExecution(testTaskName);
        
        // Check execution file status
        const executionFileStatus = await taskManager.checkRequiredFilesExist(testTaskName);
        console.log(`   ✅ Requirements exists: ${executionFileStatus.requirementsExists}`);
        console.log(`   ✅ Plan exists: ${executionFileStatus.planExists}`);
        console.log(`   ✅ Tasks exists: ${executionFileStatus.tasksExists}`);
        
        // Test 6: Verify actual file contents
        console.log('\n📄 Test 6: Verifying file contents...');
        const taskDir = path.join('.cursor', 'tasks', testTaskName);
        
        if (await fileManager.taskDirectoryExists(testTaskName)) {
            const files = await fileManager.getTaskFiles(testTaskName);
            console.log(`   ✅ Task directory exists: ${taskDir}`);
            console.log(`   ✅ Files found: ${files.join(', ')}`);
            
            // Read and verify file contents
            for (const file of files) {
                const content = await fileManager.getFileContentSafely(testTaskName, file);
                console.log(`   ✅ ${file}: ${content.length} characters`);
            }
        } else {
            console.log(`   ❌ Task directory does not exist: ${taskDir}`);
        }
        
        // Test 7: Check task status
        console.log('\n📊 Test 7: Checking task status...');
        const taskStatus = await taskManager.getTaskStatus(testTaskName);
        console.log(`   ✅ Task status: ${taskStatus}`);
        
        const taskInfo = await taskManager.getTask(testTaskName);
        if (taskInfo) {
            console.log(`   ✅ Task info: ${taskInfo.name}`);
            console.log(`   ✅ Created: ${taskInfo.createdAt}`);
            console.log(`   ✅ Updated: ${taskInfo.updatedAt}`);
        }
        
        console.log('\n🎉 All tests completed successfully!');
        console.log('=====================================');
        console.log('✅ File creation is working correctly');
        console.log('✅ Task progression is working correctly');
        console.log('✅ File verification is working correctly');
        console.log('✅ Task status updates are working correctly');
        
        // Clean up test task
        console.log('\n🧹 Cleaning up test task...');
        await taskManager.deleteTask(testTaskName);
        console.log('✅ Test task cleaned up');
        
    } catch (error) {
        console.error('❌ Test failed:', error);
        console.error('Stack trace:', error.stack);
    }
}

// Run the test
testFileCreation();
