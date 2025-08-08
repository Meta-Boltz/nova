#!/usr/bin/env node

// Test script to simulate the complete Nova workflow
import { TaskManager } from './dist/utils/taskManager.js';

async function testWorkflow() {
  console.log('🧪 Testing Complete Nova Workflow\n');

  try {
    const taskManager = new TaskManager();
    
    // Step 1: Create task (simulates @Nova command)
    const userRequest = 'Create a React web app for todo list';
    const briefName = 'workflow-test-todo';
    
    console.log('📋 Step 1: Creating task (simulates @Nova command)');
    const task = await taskManager.createNewTask(userRequest, briefName);
    console.log(`✅ Task created: ${task.briefName}`);
    
    // Check if requirements file exists
    const fs = await import('fs-extra');
    const requirementsPath = `.cursor/tasks/${briefName}/requirements.md`;
    const requirementsExist = await fs.pathExists(requirementsPath);
    console.log(`📁 Requirements file exists: ${requirementsExist ? '✅' : '❌'}`);
    
    if (requirementsExist) {
      console.log('📋 User should now review requirements file');
      console.log('📋 User should type: "Continue to planning phase"');
      
      // Simulate user continuing to planning
      console.log('\n📝 Step 2: User continues to planning phase');
      const planPath = await taskManager.continueToPlanning(briefName);
      const planExists = await fs.pathExists(planPath);
      console.log(`📁 Plan file exists: ${planExists ? '✅' : '❌'}`);
      
      if (planExists) {
        console.log('📝 User should now review plan file');
        console.log('📝 User should type: "Continue to tasks phase"');
        
        // Simulate user continuing to tasks
        console.log('\n📋 Step 3: User continues to tasks phase');
        const tasksPath = await taskManager.continueToTasks(briefName);
        const tasksExist = await fs.pathExists(tasksPath);
        console.log(`📁 Tasks file exists: ${tasksExist ? '✅' : '❌'}`);
        
        if (tasksExist) {
          console.log('📋 User should now review tasks file');
          console.log('📋 User should type: "Continue to execution phase"');
          
          // Simulate user continuing to execution
          console.log('\n⚡ Step 4: User continues to execution phase');
          const tasks = await taskManager.continueToExecution(briefName);
          console.log(`✅ Execution ready with ${tasks.length} tasks`);
          
          console.log('\n🎉 Workflow completed successfully!');
          console.log('✅ All files created and workflow followed');
        }
      }
    }
    
    console.log('\n📊 Final Status:');
    console.log('================');
    console.log(`✅ Requirements: ${requirementsExist ? 'PASSED' : 'FAILED'}`);
    console.log(`✅ Planning: ${planExists ? 'PASSED' : 'FAILED'}`);
    console.log(`✅ Tasks: ${tasksExist ? 'PASSED' : 'FAILED'}`);
    console.log(`✅ Execution: ${tasks ? 'PASSED' : 'FAILED'}`);
    
  } catch (error) {
    console.error('❌ Test failed:', error);
  }
}

testWorkflow();

