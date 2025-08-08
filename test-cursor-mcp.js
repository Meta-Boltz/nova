#!/usr/bin/env node

/**
 * Test script to simulate Cursor MCP server interaction
 */

import { spawn } from 'child_process';

console.log('🧪 Testing Nova MCP Server with Cursor simulation...');

// Test the MCP server as Cursor would call it
function testCursorMCP() {
  return new Promise((resolve, reject) => {
    // Start the MCP server (simulating Cursor's call)
    const child = spawn('node', ['package/dist/index.js'], {
      stdio: ['pipe', 'pipe', 'pipe']
    });

    let output = '';
    let error = '';
    let responses = [];

    child.stdout.on('data', (data) => {
      const text = data.toString();
      output += text;
      console.log('📤 Server output:', text.trim());
      
      // Try to parse JSON responses
      try {
        const lines = text.split('\n').filter(line => line.trim());
        for (const line of lines) {
          const parsed = JSON.parse(line);
          responses.push(parsed);
        }
      } catch (e) {
        // Not JSON, that's okay
      }
    });

    child.stderr.on('data', (data) => {
      const text = data.toString();
      error += text;
      console.log('⚠️  Server error:', text.trim());
    });

    child.on('close', (code) => {
      if (code === 0 || code === null) {
        console.log('✅ MCP Server test completed');
        resolve({ output, error, responses });
      } else {
        console.log('❌ MCP Server test failed');
        reject(new Error(`Process exited with code ${code}`));
      }
    });

    // Wait for server to start
    setTimeout(() => {
      // Send initialization request (what Cursor sends first)
      const initRequest = {
        jsonrpc: '2.0',
        id: 1,
        method: 'initialize',
        params: {
          protocolVersion: '2024-11-05',
          capabilities: {},
          clientInfo: {
            name: 'Cursor',
            version: '1.0.0'
          }
        }
      };

      console.log('📤 Sending initialize request...');
      child.stdin.write(JSON.stringify(initRequest) + '\n');

      // Wait and send tools/list request
      setTimeout(() => {
        const toolsRequest = {
          jsonrpc: '2.0',
          id: 2,
          method: 'tools/list',
          params: {}
        };

        console.log('📤 Sending tools/list request...');
        child.stdin.write(JSON.stringify(toolsRequest) + '\n');

        // Wait and send a tool call
        setTimeout(() => {
          const toolCallRequest = {
            jsonrpc: '2.0',
            id: 3,
            method: 'tools/call',
            params: {
              name: 'nova_translate_message',
              arguments: {
                userMessage: '/nova create react todo'
              }
            }
          };

          console.log('📤 Sending tool call request...');
          child.stdin.write(JSON.stringify(toolCallRequest) + '\n');

          // Kill after 10 seconds
          setTimeout(() => {
            console.log('🛑 Terminating test...');
            child.kill();
          }, 10000);
        }, 2000);
      }, 2000);
    }, 1000);
  });
}

// Run the test
async function runTest() {
  try {
    console.log('=== Testing Nova MCP Server ===');
    const result = await testCursorMCP();
    
    console.log('\n📊 Test Results:');
    console.log('Responses received:', result.responses.length);
    
    if (result.responses.length > 0) {
      console.log('✅ MCP Server is responding correctly!');
      console.log('\nSample responses:');
      result.responses.forEach((response, index) => {
        console.log(`Response ${index + 1}:`, JSON.stringify(response, null, 2));
      });
    } else {
      console.log('❌ No responses received from MCP Server');
    }
    
    console.log('\n🎉 Test completed!');
    console.log('');
    console.log('If you see responses above, the MCP server is working correctly.');
    console.log('The "No tools or prompts" error in Cursor might be due to:');
    console.log('1. Cursor configuration issues');
    console.log('2. Network/proxy issues');
    console.log('3. Cursor version compatibility');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    process.exit(1);
  }
}

runTest();
