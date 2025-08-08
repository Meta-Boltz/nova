#!/usr/bin/env node

// Nova MCP Demo Script
// This script demonstrates the Nova MCP functionality

import { TaskManager } from './dist/utils/taskManager.js';
import { FileManager } from './dist/utils/fileManager.js';
import { AIProcessor } from './dist/utils/aiProcessor.js';

async function runDemo() {
  console.log('🚀 Nova MCP Demo\n');

  try {
    // Initialize components
    const taskManager = new TaskManager();
    const fileManager = new FileManager();
    const aiProcessor = AIProcessor.getInstance();

    // Demo 1: Create a new task
    console.log('📋 Demo 1: Creating a new task');
    const userRequest = 'Create a React todo app with user authentication and real-time updates';
    const briefName = 'demo-todo-app';
    
    const task = await taskManager.createNewTask(userRequest, briefName);
    console.log(`✅ Task created: ${task.briefName} (ID: ${task.id})`);
    console.log(`📁 Requirements file generated: .cursor/tasks/${briefName}/requirements.md\n`);

    // Demo 2: Continue to planning
    console.log('📝 Demo 2: Continuing to planning phase');
    const planPath = await taskManager.continueToPlanning(briefName);
    console.log(`✅ Plan generated: ${planPath}\n`);

    // Demo 3: Continue to tasks
    console.log('📋 Demo 3: Continuing to tasks phase');
    const tasksPath = await taskManager.continueToTasks(briefName);
    console.log(`✅ Tasks generated: ${tasksPath}\n`);

    // Demo 4: Continue to execution
    console.log('⚡ Demo 4: Continuing to execution phase');
    const tasks = await taskManager.continueToExecution(briefName);
    console.log(`✅ Execution phase initiated with ${tasks.length} tasks\n`);

    // Demo 5: Execute a specific task
    console.log('🔧 Demo 5: Executing a specific task');
    if (tasks.length > 0) {
      const firstTask = tasks[0];
      const executionPath = await taskManager.executeTask(firstTask, briefName);
      console.log(`✅ Task execution file generated: ${executionPath}\n`);
    }

    // Demo 6: Get status
    console.log('📊 Demo 6: Getting task status');
    const progress = await taskManager.getTaskProgress(briefName);
    console.log(`📈 Progress: ${progress.progress}% (Phase: ${progress.phase})\n`);

    // Demo 7: List all tasks
    console.log('📋 Demo 7: Listing all active tasks');
    const activeTasks = taskManager.getActiveTasks();
    console.log(`📊 Active tasks: ${activeTasks.length}`);
    activeTasks.forEach(task => {
      console.log(`  - ${task.briefName}: ${task.status}`);
    });

    console.log('\n🎉 Demo completed successfully!');
    console.log('\n📁 Generated files:');
    console.log(`  - .cursor/tasks/${briefName}/requirements.md`);
    console.log(`  - .cursor/tasks/${briefName}/plan.md`);
    console.log(`  - .cursor/tasks/${briefName}/tasks.md`);
    console.log(`  - .cursor/tasks/${briefName}/execution-*.md`);

  } catch (error) {
    console.error('❌ Demo failed:', error);
  }
}

// Run the demo
runDemo();





