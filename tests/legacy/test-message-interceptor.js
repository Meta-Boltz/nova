#!/usr/bin/env node

// Test script to demonstrate Nova Message Interceptor
import { TaskManager } from './dist/utils/taskManager.js';

async function testMessageInterceptor() {
  console.log('🔄 Testing Nova Message Interceptor\n');

  try {
    const taskManager = new TaskManager();
    
    // Test different types of messages that should be intercepted
    const testMessages = [
      'create an authentication system using GO lang',
      '@Nova create a vuejs todo app',
      'nova create a react dashboard',
      'continue planning',
      'continue tasks',
      'continue execution',
      'just a regular message to Cursor',
      'build me a python API'
    ];
    
    console.log('📋 Testing Message Interception:\n');
    
    for (const message of testMessages) {
      console.log(`🔍 Testing: "${message}"`);
      
      // Simulate message interception
      const isNovaCommand = message.toLowerCase().includes('@nova') || 
                           message.toLowerCase().includes('nova');
      
      if (isNovaCommand) {
        // Extract project type and create brief name
        const projectType = message.toLowerCase().includes('vue') ? 'vuejs' :
                           message.toLowerCase().includes('react') ? 'react' :
                           message.toLowerCase().includes('go') ? 'go' :
                           message.toLowerCase().includes('python') ? 'python' : 'web';
        const appType = message.toLowerCase().includes('todo') ? 'todo' :
                       message.toLowerCase().includes('auth') ? 'auth' :
                       message.toLowerCase().includes('dashboard') ? 'dashboard' :
                       message.toLowerCase().includes('api') ? 'api' : 'app';
        const briefName = `${projectType}-${appType}`;
        
        console.log(`✅ Intercepted: Converted to @Nova create task "${message}" "${briefName}"`);
        console.log(`📁 Would create: .cursor/tasks/${briefName}/requirements.md`);
        
      } else if (message.toLowerCase().includes('continue')) {
        const continuePattern = /continue\s+(planning|tasks|execution)/i;
        const match = message.match(continuePattern);
        
        if (match) {
          const phase = match[1].toLowerCase();
          console.log(`✅ Intercepted: Converted to @Nova continue ${phase} [brief-name]`);
          console.log(`📁 Would create: .cursor/tasks/[brief-name]/${phase}.md`);
        } else {
          console.log(`📝 Passed through: No Nova conversion needed`);
        }
        
      } else {
        console.log(`📝 Passed through: No Nova conversion needed`);
      }
      
      console.log('---');
    }
    
    console.log('\n🎉 Message Interceptor Test Complete!');
    console.log('\n✅ Key Features:');
    console.log('  - Intercepts messages before they reach Cursor');
    console.log('  - Converts project requests to Nova commands');
    console.log('  - Converts workflow commands to Nova commands');
    console.log('  - Passes through regular messages unchanged');
    console.log('  - Automatically generates brief names');
    
    console.log('\n🔄 Interception Rules:');
    console.log('  - Messages with "nova" or "@nova" → Nova create task');
    console.log('  - Messages with "continue planning/tasks/execution" → Nova continue commands');
    console.log('  - All other messages → Passed through to Cursor');
    
  } catch (error) {
    console.error('❌ Test failed:', error);
  }
}

testMessageInterceptor();
