#!/usr/bin/env node

/**
 * Nova MCP Test Suite
 * 
 * This test file validates the Nova MCP server functionality
 * by simulating MCP requests and verifying responses.
 */

import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

class NovaMCPTester {
	constructor() {
		this.serverProcess = null;
		this.testResults = [];
	}

	async startServer() {
		return new Promise((resolve, reject) => {
			const serverPath = join(__dirname, '..', 'dist', 'index.js');
			
			this.serverProcess = spawn('node', [serverPath], {
				stdio: ['pipe', 'pipe', 'pipe']
			});

			// Wait for server to start
			setTimeout(() => {
				console.log('✅ Nova MCP Server started');
				resolve();
			}, 1000);

			this.serverProcess.on('error', (error) => {
				console.error('❌ Failed to start server:', error);
				reject(error);
			});
		});
	}

	async stopServer() {
		if (this.serverProcess) {
			this.serverProcess.kill();
			console.log('🛑 Nova MCP Server stopped');
		}
	}

	async sendRequest(request) {
		return new Promise((resolve, reject) => {
			if (!this.serverProcess) {
				reject(new Error('Server not started'));
				return;
			}

			const requestStr = JSON.stringify(request) + '\n';
			this.serverProcess.stdin.write(requestStr);

			// Collect response
			let response = '';
			this.serverProcess.stdout.on('data', (data) => {
				response += data.toString();
			});

			// Wait for response
			setTimeout(() => {
				try {
					const parsedResponse = JSON.parse(response);
					resolve(parsedResponse);
				} catch (error) {
					reject(new Error(`Failed to parse response: ${response}`));
				}
			}, 500);
		});
	}

	async testListTools() {
		console.log('\n🧪 Testing List Tools...');
		
		const request = {
			jsonrpc: '2.0',
			id: 1,
			method: 'tools/list',
			params: {}
		};

		try {
			const response = await this.sendRequest(request);
			
			if (response.result && response.result.tools) {
				console.log(`✅ List Tools: Found ${response.result.tools.length} tools`);
				this.testResults.push({
					test: 'List Tools',
					status: 'PASS',
					details: `Found ${response.result.tools.length} tools`
				});
			} else {
				console.log('❌ List Tools: Invalid response format');
				this.testResults.push({
					test: 'List Tools',
					status: 'FAIL',
					details: 'Invalid response format'
				});
			}
		} catch (error) {
			console.log(`❌ List Tools: ${error.message}`);
			this.testResults.push({
				test: 'List Tools',
				status: 'FAIL',
				details: error.message
			});
		}
	}

	async testTranslateMessage() {
		console.log('\n🧪 Testing Translate Message...');
		
		const request = {
			jsonrpc: '2.0',
			id: 2,
			method: 'tools/call',
			params: {
				name: 'nova_translate_message',
				arguments: {
					userMessage: '/nova create react todo'
				}
			}
		};

		try {
			const response = await this.sendRequest(request);
			
			if (response.result && response.result.content) {
				console.log('✅ Translate Message: Success');
				this.testResults.push({
					test: 'Translate Message',
					status: 'PASS',
					details: 'Successfully translated message'
				});
			} else {
				console.log('❌ Translate Message: Invalid response format');
				this.testResults.push({
					test: 'Translate Message',
					status: 'FAIL',
					details: 'Invalid response format'
				});
			}
		} catch (error) {
			console.log(`❌ Translate Message: ${error.message}`);
			this.testResults.push({
				test: 'Translate Message',
				status: 'FAIL',
				details: error.message
			});
		}
	}

	async testCreateTask() {
		console.log('\n🧪 Testing Create Task...');
		
		const request = {
			jsonrpc: '2.0',
			id: 3,
			method: 'tools/call',
			params: {
				name: 'nova_create_task',
				arguments: {
					userRequest: 'Create a React todo application',
					briefName: 'react-todo'
				}
			}
		};

		try {
			const response = await this.sendRequest(request);
			
			if (response.result && response.result.content) {
				console.log('✅ Create Task: Success');
				this.testResults.push({
					test: 'Create Task',
					status: 'PASS',
					details: 'Successfully created task'
				});
			} else {
				console.log('❌ Create Task: Invalid response format');
				this.testResults.push({
					test: 'Create Task',
					status: 'FAIL',
					details: 'Invalid response format'
				});
			}
		} catch (error) {
			console.log(`❌ Create Task: ${error.message}`);
			this.testResults.push({
				test: 'Create Task',
				status: 'FAIL',
				details: error.message
			});
		}
	}

	printResults() {
		console.log('\n📊 Test Results:');
		console.log('================');
		
		const passed = this.testResults.filter(r => r.status === 'PASS').length;
		const failed = this.testResults.filter(r => r.status === 'FAIL').length;
		const total = this.testResults.length;

		this.testResults.forEach(result => {
			const icon = result.status === 'PASS' ? '✅' : '❌';
			console.log(`${icon} ${result.test}: ${result.status}`);
			console.log(`   ${result.details}`);
		});

		console.log('\n📈 Summary:');
		console.log(`   Total: ${total}`);
		console.log(`   Passed: ${passed}`);
		console.log(`   Failed: ${failed}`);
		console.log(`   Success Rate: ${((passed / total) * 100).toFixed(1)}%`);

		if (failed > 0) {
			process.exit(1);
		}
	}

	async runAllTests() {
		console.log('🚀 Starting Nova MCP Test Suite...');
		
		try {
			await this.startServer();
			
			await this.testListTools();
			await this.testTranslateMessage();
			await this.testCreateTask();
			
			this.printResults();
		} catch (error) {
			console.error('❌ Test suite failed:', error);
			process.exit(1);
		} finally {
			await this.stopServer();
		}
	}
}

// Run tests if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
	const tester = new NovaMCPTester();
	tester.runAllTests();
}
