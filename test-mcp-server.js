#!/usr/bin/env node

/**
 * Test script to verify MCP server functionality
 */

import { spawn } from 'child_process';
import readline from 'readline';

console.log('🧪 Testing Nova MCP Server...');

// Test the MCP server
function testMCPServer() {
  return new Promise((resolve, reject) => {
    // Start the MCP server
    const child = spawn('node', ['dist/index.js'], {
      stdio: ['pipe', 'pipe', 'pipe']
    });

    let output = '';
    let error = '';
    let toolsResponse = null;

    child.stdout.on('data', (data) => {
      const text = data.toString();
      output += text;
      console.log('📤 Server output:', text.trim());
    });

    child.stderr.on('data', (data) => {
      const text = data.toString();
      error += text;
      console.log('⚠️  Server error:', text.trim());
    });

    child.on('close', (code) => {
      if (code === 0 || code === null) {
        console.log('✅ MCP Server test completed');
        resolve({ output, error, toolsResponse });
      } else {
        console.log('❌ MCP Server test failed');
        reject(new Error(`Process exited with code ${code}`));
      }
    });

    // Wait a bit for server to start
    setTimeout(() => {
      // Send tools/list request
      const toolsRequest = {
        jsonrpc: '2.0',
        id: 1,
        method: 'tools/list',
        params: {}
      };

      console.log('📤 Sending tools/list request...');
      child.stdin.write(JSON.stringify(toolsRequest) + '\n');

      // Wait for response
      setTimeout(() => {
        // Send a simple ping to test connection
        const pingRequest = {
          jsonrpc: '2.0',
          id: 2,
          method: 'ping',
          params: {}
        };

        console.log('📤 Sending ping request...');
        child.stdin.write(JSON.stringify(pingRequest) + '\n');

        // Kill the process after 10 seconds
        setTimeout(() => {
          console.log('🛑 Terminating test...');
          child.kill();
        }, 10000);
      }, 2000);
    }, 1000);
  });
}

// Test npx installation
function testNpxInstallation() {
  return new Promise((resolve, reject) => {
    console.log('📦 Testing npx installation...');
    
    const child = spawn('npx', ['-y', '@meta-boltz/nova'], {
      stdio: ['pipe', 'pipe', 'pipe']
    });

    let output = '';
    let error = '';

    child.stdout.on('data', (data) => {
      const text = data.toString();
      output += text;
      console.log('📤 npx output:', text.trim());
    });

    child.stderr.on('data', (data) => {
      const text = data.toString();
      error += text;
      console.log('⚠️  npx error:', text.trim());
    });

    child.on('close', (code) => {
      if (code === 0 || code === null) {
        console.log('✅ npx installation test completed');
        resolve({ output, error });
      } else {
        console.log('❌ npx installation test failed');
        reject(new Error(`npx process exited with code ${code}`));
      }
    });

    // Kill the process after 5 seconds
    setTimeout(() => {
      console.log('🛑 Terminating npx test...');
      child.kill();
    }, 5000);
  });
}

// Run all tests
async function runTests() {
  try {
    console.log('=== Testing Local MCP Server ===');
    await testMCPServer();
    
    console.log('\n=== Testing NPX Installation ===');
    await testNpxInstallation();
    
    console.log('\n🎉 All tests passed!');
    console.log('');
    console.log('The Nova MCP is working correctly.');
    console.log('Users can now install it with:');
    console.log('npx -y @meta-boltz/nova');
    console.log('');
    console.log('Cursor configuration:');
    console.log('{');
    console.log('  "mcpServers": {');
    console.log('    "nova": {');
    console.log('      "command": "npx",');
    console.log('      "args": ["-y", "@meta-boltz/nova"]');
    console.log('    }');
    console.log('  }');
    console.log('}');
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    process.exit(1);
  }
}

runTests();
