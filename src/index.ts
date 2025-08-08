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
			return {
				tools: this.toolHandler.getAvailableTools()
			};
		});

		// Handle tool calls
		this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
			const { name, arguments: args } = request.params;
			return await this.toolHandler.handleToolCall(name, args);
		});
	}

	async run() {
		await this.server.connect(new StdioServerTransport());
		console.log('🚀 Nova MCP Server is running...');
	}
}

// Start the server
const server = new NovaMCPServer();
server.run().catch(console.error);
