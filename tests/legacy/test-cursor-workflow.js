#!/usr/bin/env node

// Test script to simulate Cursor's MCP workflow
import { TaskManager } from './dist/utils/taskManager.js';

async function testCursorWorkflow() {
  console.log('🧪 Testing Nova MCP with Cursor Workflow\n');

  try {
    const taskManager = new TaskManager();
    
    // Simulate Cursor calling @Nova
    const userRequest = 'Create a React web app for todo list';
    const briefName = 'cursor-test-todo';
    
    console.log('📋 Step 1: Cursor calls @Nova');
    console.log(`Request: "${userRequest}"`);
    
    // This simulates what happens when Cursor calls the MCP
    const task = await taskManager.createNewTask(userRequest, briefName);
    console.log(`✅ Task created: ${task.briefName}`);
    
    // Generate all phases immediately (what the updated MCP does)
    console.log('\n📝 Step 2: Generating all phases immediately');
    const planPath = await taskManager.continueToPlanning(briefName);
    console.log(`✅ Plan: ${planPath}`);
    
    const tasksPath = await taskManager.continueToTasks(briefName);
    console.log(`✅ Tasks: ${tasksPath}`);
    
    const tasks = await taskManager.continueToExecution(briefName);
    console.log(`✅ Execution: ${tasks.length} tasks ready`);
    
    console.log('\n📊 Step 3: Checking generated files');
    const fs = await import('fs-extra');
    const taskDir = `.cursor/tasks/${briefName}`;
    
    const files = await fs.readdir(taskDir);
    console.log('📁 Generated files:');
    files.forEach(file => {
      console.log(`  - ${file}`);
    });
    
    console.log('\n🎉 Test completed successfully!');
    console.log('✅ Nova MCP is ready for Cursor integration');
    
  } catch (error) {
    console.error('❌ Test failed:', error);
  }
}

testCursorWorkflow();



