#!/usr/bin/env node

// Test script to simulate Cursor's MCP call and verify response
import { TaskManager } from './dist/utils/taskManager.js';
import { FileManager } from './dist/utils/fileManager.js';

async function testMCPResponse() {
  console.log('🧪 Testing Nova MCP Response for Cursor\n');

  try {
    const taskManager = new TaskManager();
    const fileManager = new FileManager();
    
    // Simulate Cursor calling @Nova
    const userRequest = 'Create a React web app for todo list';
    const briefName = 'cursor-test-todo';
    
    console.log('📋 Step 1: Simulating Cursor MCP call');
    console.log(`Request: "${userRequest}"`);
    
    // This is what happens when Cursor calls nova_create_task
    const task = await taskManager.createNewTask(userRequest, briefName);
    console.log(`✅ Task created: ${task.briefName} (ID: ${task.id})`);
    
    // Check if requirements file was actually created
    const requirementsPath = `.cursor/tasks/${briefName}/requirements.md`;
    const fs = await import('fs-extra');
    const requirementsExist = await fs.pathExists(requirementsPath);
    
    console.log(`📁 Requirements file exists: ${requirementsExist ? '✅' : '❌'}`);
    
    if (requirementsExist) {
      const content = await fs.readFile(requirementsPath, 'utf8');
      console.log(`📄 File size: ${content.length} characters`);
      console.log(`📄 Contains "Requirements Analysis": ${content.includes('Requirements Analysis') ? '✅' : '❌'}`);
    }
    
    console.log('\n📝 Step 2: Testing planning phase');
    const planPath = await taskManager.continueToPlanning(briefName);
    const planExists = await fs.pathExists(planPath);
    console.log(`📁 Plan file exists: ${planExists ? '✅' : '❌'}`);
    
    console.log('\n📋 Step 3: Testing tasks phase');
    const tasksPath = await taskManager.continueToTasks(briefName);
    const tasksExist = await fs.pathExists(tasksPath);
    console.log(`📁 Tasks file exists: ${tasksExist ? '✅' : '❌'}`);
    
    console.log('\n📊 Step 4: Checking all generated files');
    const taskDir = `.cursor/tasks/${briefName}`;
    const files = await fs.readdir(taskDir);
    console.log('📁 All generated files:');
    files.forEach(file => {
      console.log(`  - ${file}`);
    });
    
    console.log('\n🎉 Test Results:');
    console.log('================');
    console.log(`✅ Task creation: ${task ? 'PASSED' : 'FAILED'}`);
    console.log(`✅ Requirements file: ${requirementsExist ? 'PASSED' : 'FAILED'}`);
    console.log(`✅ Plan file: ${planExists ? 'PASSED' : 'FAILED'}`);
    console.log(`✅ Tasks file: ${tasksExist ? 'PASSED' : 'FAILED'}`);
    console.log(`✅ Total files: ${files.length} files created`);
    
    if (requirementsExist && planExists && tasksExist) {
      console.log('\n🎉 All tests passed! Nova MCP is working correctly.');
      console.log('✅ Files are being created properly');
      console.log('✅ Cursor should now see the generated files');
    } else {
      console.log('\n❌ Some tests failed. Check the MCP implementation.');
    }
    
  } catch (error) {
    console.error('❌ Test failed:', error);
  }
}

testMCPResponse();


