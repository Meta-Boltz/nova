import { TaskManager } from '../utils/taskManager.js';
import { FileManager } from '../utils/fileManager.js';
import { AIProcessor } from '../utils/aiProcessor.js';
import { NovaTask, ExecutionTask } from '../types.js';
import { ContentGenerator } from '../generators/ContentGenerator.js';

export class ToolHandler {
	private taskManager: TaskManager;
	private contentGenerator: ContentGenerator;

	constructor(taskManager: TaskManager, _fileManager: FileManager, _aiProcessor: AIProcessor) {
		this.taskManager = taskManager;
		this.contentGenerator = new ContentGenerator();
	}

	getAvailableTools() {
		return [
			{
				name: 'nova_translate_message',
				description: 'Translate user messages to Nova commands',
				inputSchema: {
					type: 'object',
					properties: {
						userMessage: {
							type: 'string',
							description: 'The user\'s message to translate'
						}
					},
					required: ['userMessage']
				}
			},
			{
				name: 'nova_create_task',
				description: 'Create a new Nova task and generate requirements analysis',
				inputSchema: {
					type: 'object',
					properties: {
						userRequest: {
							type: 'string',
							description: 'The user\'s request or project description'
						},
						briefName: {
							type: 'string',
							description: 'Brief name for the task directory (e.g., "web-app", "api-service")'
						}
					},
					required: ['userRequest', 'briefName']
				}
			},
			{
				name: 'nova_continue_planning',
				description: 'Continue to planning phase and generate execution plan',
				inputSchema: {
					type: 'object',
					properties: {
						briefName: {
							type: 'string',
							description: 'Brief name of the task to continue planning'
						}
					},
					required: ['briefName']
				}
			},
			{
				name: 'nova_continue_tasks',
				description: 'Continue to tasks phase and generate executable tasks list',
				inputSchema: {
					type: 'object',
					properties: {
						briefName: {
							type: 'string',
							description: 'Brief name of the task to generate tasks for'
						}
					},
					required: ['briefName']
				}
			},
			{
				name: 'nova_continue_execution',
				description: 'Continue to execution phase and start code generation',
				inputSchema: {
					type: 'object',
					properties: {
						briefName: {
							type: 'string',
							description: 'Brief name of the task to execute'
						}
					},
					required: ['briefName']
				}
			},
			{
				name: 'nova_execute_task',
				description: 'Execute a specific task and generate code',
				inputSchema: {
					type: 'object',
					properties: {
						briefName: {
							type: 'string',
							description: 'Brief name of the task'
						},
						taskId: {
							type: 'string',
							description: 'ID of the task to execute'
						}
					},
					required: ['briefName', 'taskId']
				}
			},
			{
				name: 'nova_get_status',
				description: 'Get current status and progress of a task',
				inputSchema: {
					type: 'object',
					properties: {
						briefName: {
							type: 'string',
							description: 'Brief name of the task to check status'
						}
					},
					required: ['briefName']
				}
			},
			{
				name: 'nova_list_tasks',
				description: 'List all active Nova tasks',
				inputSchema: {
					type: 'object',
					properties: {}
				}
			},
			{
				name: 'nova_wait_for_user',
				description: 'Wait for user confirmation before proceeding',
				inputSchema: {
					type: 'object',
					properties: {
						message: {
							type: 'string',
							description: 'Message to display to user'
						}
					},
					required: ['message']
				}
			},
			{
				name: 'nova_update_task_status',
				description: 'Update task status in tasks.md file',
				inputSchema: {
					type: 'object',
					properties: {
						briefName: {
							type: 'string',
							description: 'Brief name of the task'
						},
						taskId: {
							type: 'string',
							description: 'ID of the task to update'
						},
						status: {
							type: 'string',
							description: 'New status (executing, completed, failed)'
						}
					},
					required: ['briefName', 'taskId', 'status']
				}
			}
		];
	}

	async handleToolCall(name: string, args: any) {
		switch (name) {
			case 'nova_translate_message':
				return this.handleTranslateMessage(args as { userMessage: string });

			case 'nova_create_task':
				return this.handleCreateTask(args as { userRequest: string; briefName: string });

			case 'nova_continue_planning':
				return this.handleContinuePlanning(args as { briefName: string });

			case 'nova_continue_tasks':
				return this.handleContinueTasks(args as { briefName: string });

			case 'nova_continue_execution':
				return this.handleContinueExecution(args as { briefName: string });

			case 'nova_execute_task':
				return this.handleExecuteTask(args as { briefName: string; taskId: string });

			case 'nova_get_status':
				return this.handleGetStatus(args as { briefName: string });

			case 'nova_list_tasks':
				return this.handleListTasks();

			case 'nova_wait_for_user':
				return this.handleWaitForUser(args as { message: string });

			case 'nova_update_task_status':
				return this.handleUpdateTaskStatus(args as { briefName: string; taskId: string; status: string });

			default:
				return {
					content: [
						{
							type: 'text',
							text: `❌ **Nova MCP Error**

Unknown tool: ${name}

Available tools:
- nova_translate_message
- nova_create_task
- nova_continue_planning
- nova_continue_tasks
- nova_continue_execution
- nova_execute_task
- nova_get_status
- nova_list_tasks
- nova_wait_for_user
- nova_update_task_status`
						}
					]
				};
		}
	}

	private async handleTranslateMessage(args: { userMessage: string }) {
		const { userMessage } = args;

		// Check if this is a Nova command (starts with /nova)
		const isNovaCommand = userMessage.toLowerCase().startsWith('/nova');

		if (!isNovaCommand) {
			// Not a Nova command, return empty response
			return {
				content: [
					{
						type: 'text',
						text: ''
					}
				]
			};
		}

		// Extract the command after /nova
		const command = userMessage.substring(6).trim().toLowerCase();

		// Handle different Nova commands
		if (command.includes('create') || command.includes('new')) {
			// Extract project type and create brief name
			const projectType = command.includes('vue') ? 'vuejs' :
				command.includes('react') ? 'react' :
					command.includes('go') ? 'go' :
						command.includes('node') ? 'nodejs' :
							command.includes('python') ? 'python' : 'web';

			const appType = command.includes('todo') ? 'todo' :
				command.includes('auth') ? 'auth' :
					command.includes('api') ? 'api' :
						command.includes('app') ? 'app' : 'app';

			const briefName = `${projectType}-${appType}`;

			return {
				content: [
					{
						type: 'text',
						text: `You are a Solution Architect, Project Manager, Senior QA. 

Help create clean and clear requirements for creating a ${appType} app using ${projectType} in .cursor/tasks/${briefName}/requirements.md. 

**IMPORTANT**: 
- Do not implement the requirements. Just generate the requirements.
- Wait for user confirmation before proceeding to the next phase.
- Ask the user to review and confirm the requirements.`
					}
				]
			};
		} else if (command.includes('continue planning')) {
			// Extract brief name from the message or use default
			const briefNameMatch = userMessage.match(/(\w+-\w+)/);
			const currentBriefName = briefNameMatch ? briefNameMatch[1] : 'project';

			return {
				content: [
					{
						type: 'text',
						text: `You are a Solution Architect, Project Manager, Senior QA.

Help create a detailed execution plan for the ${currentBriefName} project in .cursor/tasks/${currentBriefName}/plan.md based on the requirements in .cursor/tasks/${currentBriefName}/requirements.md.

**IMPORTANT**: 
- Do not implement the plan. Just generate the plan.
- Wait for user confirmation before proceeding to the next phase.
- Ask the user to review and confirm the plan.`
					}
				]
			};
		} else if (command.includes('continue tasks')) {
			// Extract brief name from the message or use default
			const briefNameMatch = userMessage.match(/(\w+-\w+)/);
			const currentBriefName = briefNameMatch ? briefNameMatch[1] : 'project';

			return {
				content: [
					{
						type: 'text',
						text: `You are a Solution Architect, Project Manager, Senior QA.

Help create a comprehensive task list for the ${currentBriefName} project in .cursor/tasks/${currentBriefName}/tasks.md based on the plan in .cursor/tasks/${currentBriefName}/plan.md.

**IMPORTANT**: 
- Do not implement the tasks. Just generate the tasks.
- Wait for user confirmation before proceeding to the next phase.
- Ask the user to review and confirm the tasks.`
					}
				]
			};
		} else if (command.includes('continue execution')) {
			// Extract brief name from the message or use default
			const briefNameMatch = userMessage.match(/(\w+-\w+)/);
			const currentBriefName = briefNameMatch ? briefNameMatch[1] : 'project';

			return {
				content: [
					{
						type: 'text',
						text: `You are a Senior Developer with 20+ years of experience.

Help implement the ${currentBriefName} project by reading the requirements in .cursor/tasks/${currentBriefName}/requirements.md, the plan in .cursor/tasks/${currentBriefName}/plan.md, and the tasks in .cursor/tasks/${currentBriefName}/tasks.md.

**IMPORTANT**: 
- Start implementing the code based on these specifications.
- Follow the tasks list systematically.
- Ask for user confirmation before making major changes.`
					}
				]
			};
		} else if (command.includes('status')) {
			// Extract brief name from the message or use default
			const briefNameMatch = userMessage.match(/(\w+-\w+)/);
			const currentBriefName = briefNameMatch ? briefNameMatch[1] : 'project';

			return {
				content: [
					{
						type: 'text',
						text: `help check the status of the ${currentBriefName} project by examining the files in .cursor/tasks/${currentBriefName}/ and report the current progress, what has been completed, and what needs to be done next.`
					}
				]
			};
		} else {
			// Unknown command
			return {
				content: [
					{
						type: 'text',
						text: `I received an unknown Nova command: "${command}". Available commands: /nova create [project-type] [app-type], /nova continue planning, /nova continue tasks, /nova continue execution, /nova status. Examples: /nova create todo app, /nova create auth system using go`
					}
				]
			};
		}
	}

	private async handleCreateTask(args: { userRequest: string; briefName: string }) {
		const { userRequest, briefName } = args;

		try {
			// Create new task
			await this.taskManager.createNewTask(userRequest, briefName);

			// Generate requirements content
			const requirementsContent = await this.contentGenerator.generateRequirementsContent(userRequest, briefName);

			return {
				content: [
					{
						type: 'text',
						text: `🎯 **Nova Translator - Requirements Phase**

You are a Solution Architect, Project Manager, Senior QA.
Help user to clear out the requirements for the ${briefName} project.
**DO NOT IMPLEMENT THE REQUIREMENTS. JUST THE GENERATE THE REQUIREMENTS.**

**Next Steps**:
1. **Create the requirements file in .cursor/tasks/${briefName}/requirements.md with the following content:**
\`\`\`markdown
${requirementsContent}
\`\`\`

2. **Ask the user to review the requirements and confirm if they want to continue to the planning phase**
3. **WAIT FOR USER CONFIRMATION** - Do not proceed to the next step until user explicitly confirms

**Available Commands**:
- \`/nova continue planning\` - Continue to planning phase (only after user confirms requirements)
- \`/nova status\` - Check current project status

---
*Generated by Nova Translator - Requirements Phase*`
					}
				]
			};
		} catch (error) {
			return {
				content: [
					{
						type: 'text',
						text: `❌ **Nova MCP Error**

Error creating task: ${error instanceof Error ? error.message : 'Unknown error'}

Please try again or check the MCP configuration.`
					}
				]
			};
		}
	}

	private async handleContinuePlanning(args: { briefName: string }) {
		const { briefName } = args;

		try {
			// Continue to planning phase
			await this.taskManager.continueToPlanning(briefName);

			// Generate plan content
			const planContent = await this.contentGenerator.generatePlanContent(briefName);

			return {
				content: [
					{
						type: 'text',
						text: `📋 **Nova Translator - Planning Phase**

You are a Solution Architect, Project Manager, Senior QA.
Help user to create a detailed execution plan for the ${briefName} project based on the requirements in .cursor/tasks/${briefName}/requirements.md.
**DO NOT IMPLEMENT THE PLAN. JUST THE GENERATE THE PLAN.**

**Next Steps**:
1. **Create the plan file in .cursor/tasks/${briefName}/plan.md with the following content:**
\`\`\`markdown
${planContent}
\`\`\`

2. **Ask the user to review the plan and confirm if they want to continue to the tasks phase**
3. **WAIT FOR USER CONFIRMATION** - Do not proceed to the next step until user explicitly confirms

**Available Commands**:
- \`/nova continue tasks\` - Continue to tasks phase (only after user confirms plan)
- \`/nova status\` - Check current project status

---
*Generated by Nova Translator - Planning Phase*`
					}
				]
			};
		} catch (error) {
			return {
				content: [
					{
						type: 'text',
						text: `❌ **Nova MCP Error**

Error continuing to planning: ${error instanceof Error ? error.message : 'Unknown error'}

Please try again or check the MCP configuration.`
					}
				]
			};
		}
	}

	private async handleContinueTasks(args: { briefName: string }) {
		const { briefName } = args;

		try {
			// Continue to tasks phase
			await this.taskManager.continueToTasks(briefName);

			const tasksContent = await this.contentGenerator.generateTasksContent(briefName);

			return {
				content: [
					{
						type: 'text',
						text: `📝 **Nova Translator - Tasks Phase**

You are a Solution Architect, Project Manager, Senior QA.
Help user to create a comprehensive task list for the ${briefName} project based on the plan in .cursor/tasks/${briefName}/plan.md.
**DO NOT IMPLEMENT THE TASKS. JUST THE GENERATE THE TASKS.**

**Next Steps**:
1. **Create the tasks file in .cursor/tasks/${briefName}/tasks.md with the following content:**
\`\`\`markdown
${tasksContent}
\`\`\`

2. **Ask the user to review the tasks and confirm if they want to continue to the execution phase**
3. **WAIT FOR USER CONFIRMATION** - Do not proceed to the next step until user explicitly confirms

**Available Commands**:
- \`/nova continue execution\` - Continue to execution phase (only after user confirms tasks)
- \`/nova status\` - Check current project status

---
*Generated by Nova Translator - Tasks Phase*`
					}
				]
			};
		} catch (error) {
			return {
				content: [
					{
						type: 'text',
						text: `❌ **Nova MCP Error**

Error continuing to tasks: ${error instanceof Error ? error.message : 'Unknown error'}

Please try again or check the MCP configuration.`
					}
				]
			};
		}
	}

	private async handleContinueExecution(args: { briefName: string }) {
		const { briefName } = args;

		try {
			// Continue to execution phase
			await this.taskManager.continueToExecution(briefName);

			return {
				content: [
					{
						type: 'text',
						text: `🚀 **Nova Translator - Execution Phase**

You are a Senior Developer with 20+ years of experience.
Help user to implement the ${briefName} project based on the requirements in .cursor/tasks/${briefName}/requirements.md, the plan in .cursor/tasks/${briefName}/plan.md, and the tasks in .cursor/tasks/${briefName}/tasks.md.

**Next Steps**:
1. **Review the project specifications from the previous phases**
2. **Start implementing the code based on the requirements, plan, and tasks**
3. **Follow the tasks list systematically for implementation**

**Available Commands**:
- \`/nova status\` - Check current project status
- \`/nova list tasks\` - List all available tasks

---
*Generated by Nova Translator - Execution Phase*`
					}
				]
			};
		} catch (error) {
			return {
				content: [
					{
						type: 'text',
						text: `❌ **Nova MCP Error**

Error continuing to execution: ${error instanceof Error ? error.message : 'Unknown error'}

Please try again or check the MCP configuration.`
					}
				]
			};
		}
	}

	private async handleExecuteTask(args: { briefName: string; taskId: string }) {
		const { briefName, taskId } = args;

		try {
			// Find the task by ID
			const task = this.findTaskById(taskId);
			if (!task) {
				throw new Error(`Task with ID ${taskId} not found`);
			}

			// Execute specific task
			await this.taskManager.executeTask(task, briefName);

			return {
				content: [
					{
						type: 'text',
						text: `✅ **Nova Translator - Task Execution**

Task ${taskId} has been executed successfully.

**Next Steps**:
1. Check the task status in \`.cursor/tasks/${briefName}/tasks.md\`
2. Continue with the next task or phase

---
*Generated by Nova Translator - Task Execution*`
					}
				]
			};
		} catch (error) {
			return {
				content: [
					{
						type: 'text',
						text: `❌ **Nova MCP Error**

Error executing task: ${error instanceof Error ? error.message : 'Unknown error'}

Please try again or check the MCP configuration.`
					}
				]
			};
		}
	}

	private async handleGetStatus(args: { briefName: string }) {
		const { briefName } = args;

		try {
			const status = await this.taskManager.getTaskStatus(briefName);

			return {
				content: [
					{
						type: 'text',
						text: `📊 **Nova Translator - Task Status**

**Task**: ${briefName}
**Status**: ${status}

**Next Steps**:
1. Check the task files in \`.cursor/tasks/${briefName}/\`
2. Continue with the appropriate phase

---
*Generated by Nova Translator - Status Check*`
					}
				]
			};
		} catch (error) {
			return {
				content: [
					{
						type: 'text',
						text: `❌ **Nova MCP Error**

Error getting status: ${error instanceof Error ? error.message : 'Unknown error'}

Please try again or check the MCP configuration.`
					}
				]
			};
		}
	}

	private async handleListTasks() {
		try {
			const tasks = await this.taskManager.getActiveTasks();

			return {
				content: [
					{
						type: 'text',
						text: `📋 **Nova Translator - All Tasks**

**Available Tasks**:
${tasks.map((task: NovaTask) => `- ${task.briefName} (${task.status})`).join('\n')}

**Next Steps**:
1. Choose a task to work on
2. Use \`/nova get status [brief-name]\` for details

---
*Generated by Nova Translator - Task List*`
					}
				]
			};
		} catch (error) {
			return {
				content: [
					{
						type: 'text',
						text: `❌ **Nova MCP Error**

Error listing tasks: ${error instanceof Error ? error.message : 'Unknown error'}

Please try again or check the MCP configuration.`
					}
				]
			};
		}
	}

	private async handleWaitForUser(args: { message: string }) {
		const { message } = args;

		return {
			content: [
				{
					type: 'text',
					text: `⏳ **Nova Translator - Waiting for User**

${message}

**Next Steps**:
1. Review the information above
2. Type your response to continue
3. Nova will wait for your input

---
*Generated by Nova Translator - User Wait*`
				}
			]
		};
	}

	private async handleUpdateTaskStatus(args: { briefName: string; taskId: string; status: string }) {
		const { briefName, taskId, status } = args;

		try {
			// Find the task by ID
			const task = this.findTaskById(taskId);
			if (!task) {
				throw new Error(`Task with ID ${taskId} not found`);
			}

			// Update task status
			task.status = status as 'pending' | 'executing' | 'completed' | 'failed';

			return {
				content: [
					{
						type: 'text',
						text: `✅ **Nova Translator - Status Updated**

Task ${taskId} status updated to: ${status}

**Next Steps**:
1. Check the updated status in \`.cursor/tasks/${briefName}/tasks.md\`
2. Continue with the next task or phase

---
*Generated by Nova Translator - Status Update*`
					}
				]
			};
		} catch (error) {
			return {
				content: [
					{
						type: 'text',
						text: `❌ **Nova MCP Error**

Error updating status: ${error instanceof Error ? error.message : 'Unknown error'}

Please try again or check the MCP configuration.`
					}
				]
			};
		}
	}

	private findTaskById(_taskId: string): ExecutionTask | null {
		// This is a simplified implementation - you might need to adjust based on your actual data structure
		// For now, we'll return null and handle the error in the calling method
		return null;
	}
}
