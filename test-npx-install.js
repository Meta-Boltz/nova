#!/usr/bin/env node

/**
 * Test script to verify npx installation works
 */

const { spawn } = require('child_process');

console.log('🧪 Testing npx installation...');

// Test if the package can be executed via npx
const testNpx = () => {
  return new Promise((resolve, reject) => {
    const child = spawn('npx', ['-y', '@meta-boltz/nova'], {
      stdio: ['pipe', 'pipe', 'pipe']
    });

    let output = '';
    let error = '';

    child.stdout.on('data', (data) => {
      output += data.toString();
    });

    child.stderr.on('data', (data) => {
      error += data.toString();
    });

    child.on('close', (code) => {
      if (code === 0) {
        console.log('✅ npx installation test passed');
        resolve(output);
      } else {
        console.log('❌ npx installation test failed');
        console.log('Error:', error);
        reject(new Error(`Process exited with code ${code}`));
      }
    });

    // Send a simple test request
    setTimeout(() => {
      child.stdin.write(JSON.stringify({
        jsonrpc: '2.0',
        id: 1,
        method: 'tools/list',
        params: {}
      }) + '\n');
    }, 1000);

    // Kill the process after 5 seconds
    setTimeout(() => {
      child.kill();
    }, 5000);
  });
};

// Test local build
const testLocalBuild = () => {
  return new Promise((resolve, reject) => {
    const child = spawn('node', ['dist/index.js'], {
      stdio: ['pipe', 'pipe', 'pipe']
    });

    let output = '';
    let error = '';

    child.stdout.on('data', (data) => {
      output += data.toString();
    });

    child.stderr.on('data', (data) => {
      error += data.toString();
    });

    child.on('close', (code) => {
      if (code === 0 || code === null) {
        console.log('✅ Local build test passed');
        resolve(output);
      } else {
        console.log('❌ Local build test failed');
        console.log('Error:', error);
        reject(new Error(`Process exited with code ${code}`));
      }
    });

    // Kill the process after 3 seconds
    setTimeout(() => {
      child.kill();
    }, 3000);
  });
};

// Run tests
async function runTests() {
  try {
    console.log('Testing local build...');
    await testLocalBuild();
    
    console.log('Testing npx installation...');
    await testNpx();
    
    console.log('🎉 All tests passed!');
    console.log('');
    console.log('The Nova MCP is ready for npx installation.');
    console.log('Users can now install it with:');
    console.log('npx -y @meta-boltz/nova');
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    process.exit(1);
  }
}

runTests();
