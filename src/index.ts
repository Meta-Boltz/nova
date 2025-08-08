#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { ListToolsRequestSchema, CallToolRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { ToolHandler } from './handlers/ToolHandler.js';
import { TaskManager } from './utils/taskManager.js';
import { FileManager } from './utils/fileManager.js';
import { AIProcessor } from './utils/aiProcessor.js';

class NovaMCPServer {
	private server: Server;
	private taskManager: TaskManager;
	private fileManager: FileManager;
	private aiProcessor: AIProcessor;
	private toolHandler: ToolHandler;

	constructor() {
		this.server = new Server({
			name: 'nova-mcp',
			version: '1.0.0',
		});

		this.taskManager = new TaskManager();
		this.fileManager = new FileManager();
		this.aiProcessor = AIProcessor.getInstance();
		this.toolHandler = new ToolHandler(this.taskManager, this.fileManager, this.aiProcessor);

		this.setupToolHandlers();
	}

	private setupToolHandlers() {
		// Tool: List available tools
		this.server.setRequestHandler(ListToolsRequestSchema, async () => {
			console.log('🔧 Listing available tools...');
			const tools = this.toolHandler.getAvailableTools();
			console.log(`Found ${tools.length} tools`);
			return {
				tools: tools
			};
		});

		// Handle tool calls
		this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
			console.log(`🛠️ Tool call: ${request.params.name}`);
			const { name, arguments: args } = request.params;
			return await this.toolHandler.handleToolCall(name, args);
		});
	}

	async run() {
		try {
			console.log('🚀 Starting Nova MCP Server...');
			await this.server.connect(new StdioServerTransport());
			console.log('✅ Nova MCP Server is running and ready for connections');
		} catch (error) {
			console.error('❌ Failed to start Nova MCP Server:', error);
			process.exit(1);
		}
	}
}

// Start the server
const server = new NovaMCPServer();
server.run().catch((error) => {
	console.error('❌ Nova MCP Server crashed:', error);
	process.exit(1);
});

// Handle process termination
process.on('SIGINT', () => {
	console.log('🛑 Shutting down Nova MCP Server...');
	process.exit(0);
});

process.on('SIGTERM', () => {
	console.log('🛑 Shutting down Nova MCP Server...');
	process.exit(0);
});
