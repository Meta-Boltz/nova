const { spawn } = require('child_process');
const path = require('path');

console.log('🧪 Testing Nova MCP Server Tool Registration...\n');

// Test the MCP server tool listing
async function testMCPServer() {
    return new Promise((resolve, reject) => {
        const mcpProcess = spawn('node', ['dist/index.js'], {
            stdio: ['pipe', 'pipe', 'pipe']
        });

        let output = '';
        let errorOutput = '';

        mcpProcess.stdout.on('data', (data) => {
            output += data.toString();
        });

        mcpProcess.stderr.on('data', (data) => {
            errorOutput += data.toString();
        });

        mcpProcess.on('close', (code) => {
            if (code === 0) {
                console.log('✅ MCP Server started successfully');
                console.log('📋 Server Output:');
                console.log(output);
                if (errorOutput) {
                    console.log('⚠️  Warnings/Errors:');
                    console.log(errorOutput);
                }
                resolve(true);
            } else {
                console.log('❌ MCP Server failed to start');
                console.log('Error Output:', errorOutput);
                reject(new Error(`MCP Server exited with code ${code}`));
            }
        });

        // Kill the process after a few seconds
        setTimeout(() => {
            mcpProcess.kill();
        }, 3000);
    });
}

// Test the tool handler directly
function testToolHandler() {
    console.log('\n🔧 Testing Tool Handler Directly...');
    
    try {
        // Import the compiled JavaScript
        const { ToolHandler } = require('./dist/handlers/ToolHandler.js');
        const { TaskManager } = require('./dist/utils/taskManager.js');
        const { FileManager } = require('./dist/utils/fileManager.js');
        const { AIProcessor } = require('./dist/utils/aiProcessor.js');
        
        const taskManager = new TaskManager();
        const fileManager = new FileManager();
        const aiProcessor = AIProcessor.getInstance();
        const toolHandler = new ToolHandler(taskManager, fileManager, aiProcessor);
        
        const tools = toolHandler.getAvailableTools();
        
        console.log(`✅ Tool Handler created successfully`);
        console.log(`✅ Found ${tools.length} tools:`);
        
        tools.forEach((tool, index) => {
            console.log(`   ${index + 1}. ${tool.name} - ${tool.description}`);
        });
        
        // Check if the new UI test tool is included
        const uiTestTool = tools.find(tool => tool.name === 'nova_generate_ui_tests');
        if (uiTestTool) {
            console.log(`✅ UI Test Generation tool found: ${uiTestTool.name}`);
        } else {
            console.log(`❌ UI Test Generation tool NOT found`);
        }
        
        return true;
    } catch (error) {
        console.error('❌ Error testing Tool Handler:', error);
        return false;
    }
}

// Run the tests
async function runTests() {
    try {
        console.log('🚀 Starting MCP Server Tests...\n');
        
        // Test 1: MCP Server startup
        await testMCPServer();
        
        // Test 2: Tool Handler
        const toolHandlerSuccess = testToolHandler();
        
        if (toolHandlerSuccess) {
            console.log('\n🎉 All tests passed!');
            console.log('The MCP server should be working correctly.');
            console.log('\n📋 Next Steps:');
            console.log('1. Restart Cursor IDE completely');
            console.log('2. Check MCP settings in Cursor');
            console.log('3. Try the /nova command again');
        } else {
            console.log('\n❌ Some tests failed');
            console.log('Check the error messages above');
        }
        
    } catch (error) {
        console.error('❌ Test suite failed:', error);
    }
}

runTests();
