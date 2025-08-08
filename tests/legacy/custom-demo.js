#!/usr/bin/env node

// Custom Nova MCP Demo for "Create a React web app for todo list"
import { TaskManager } from './dist/utils/taskManager.js';

async function runCustomDemo() {
  console.log('🚀 Nova MCP - Custom Demo for Your Request\n');

  try {
    const taskManager = new TaskManager();
    
    // Your specific request
    const userRequest = 'Create a React web app for todo list';
    const briefName = 'react-todo-app';
    
    console.log('📋 Step 1: Creating Requirements Analysis');
    console.log(`Request: "${userRequest}"`);
    
    const task = await taskManager.createNewTask(userRequest, briefName);
    console.log(`✅ Task created: ${task.briefName} (ID: ${task.id})`);
    console.log(`📁 Requirements file: .cursor/tasks/${briefName}/requirements.md\n`);

    console.log('📝 Step 2: Generating Execution Plan');
    const planPath = await taskManager.continueToPlanning(briefName);
    console.log(`✅ Plan generated: ${planPath}\n`);

    console.log('📋 Step 3: Creating Task Breakdown');
    const tasksPath = await taskManager.continueToTasks(briefName);
    console.log(`✅ Tasks generated: ${tasksPath}\n`);

    console.log('⚡ Step 4: Preparing for Code Generation');
    const tasks = await taskManager.continueToExecution(briefName);
    console.log(`✅ Execution phase ready with ${tasks.length} tasks\n`);

    console.log('🔧 Step 5: Executing First Task');
    if (tasks.length > 0) {
      const firstTask = tasks[0];
      const executionPath = await taskManager.executeTask(firstTask, briefName);
      console.log(`✅ Task execution file: ${executionPath}\n`);
    }

    console.log('📊 Step 6: Current Status');
    const progress = await taskManager.getTaskProgress(briefName);
    console.log(`📈 Progress: ${progress.progress}% (Phase: ${progress.phase})\n`);

    console.log('🎉 Nova MCP Workflow Complete!');
    console.log('\n📁 Generated Files:');
    console.log(`  - .cursor/tasks/${briefName}/requirements.md`);
    console.log(`  - .cursor/tasks/${briefName}/plan.md`);
    console.log(`  - .cursor/tasks/${briefName}/tasks.md`);
    console.log(`  - .cursor/tasks/${briefName}/execution-*.md`);

  } catch (error) {
    console.error('❌ Demo failed:', error);
  }
}

runCustomDemo();





