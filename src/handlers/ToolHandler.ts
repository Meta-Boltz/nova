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
			},
			{
				name: 'nova_generate_ui_tests',
				description: 'Generate UI/visual test scripts based on CSV data and template',
				inputSchema: {
					type: 'object',
					properties: {
						csvData: {
							type: 'string',
							description: 'CSV data containing test information'
						},
						template: {
							type: 'string',
							description: 'Template file content for test generation'
						},
						projectPath: {
							type: 'string',
							description: 'Path to the current project'
						}
					},
					required: ['csvData', 'template', 'projectPath']
				}
			},
			{
				name: 'nova_check_files',
				description: 'Check if required files exist and recreate missing ones',
				inputSchema: {
					type: 'object',
					properties: {
						briefName: {
							type: 'string',
							description: 'Brief name of the task to check files for'
						}
					},
					required: ['briefName']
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

			case 'nova_generate_ui_tests':
				return this.handleGenerateUITests(args as { csvData: string; template: string; projectPath: string });

			case 'nova_check_files':
				return this.handleCheckFiles(args as { briefName: string });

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
- nova_update_task_status
- nova_generate_ui_tests
- nova_check_files`
						}
					]
				};
		}
	}

	private async handleTranslateMessage(args: { userMessage: string }) {
		const { userMessage } = args;

		// Check if the message starts with /nova
		if (!userMessage.startsWith('/nova')) {
			return {
				content: [
					{
						type: 'text',
						text: 'This MCP is designed to work with /nova commands. Please start your message with /nova followed by your request.'
					}
				]
			};
		}

		// Extract the command after /nova
		const command = userMessage.substring(6).trim();

		// If no command provided, show help
		if (!command) {
			return {
				content: [
					{
						type: 'text',
						text: `Welcome to Nova MCP! 🚀

I'm here to help you with any development task. Here are some examples of what you can do:

**Project Creation:**
- /nova create a React todo app
- /nova build a Python API service
- /nova generate a Vue.js authentication system
- /nova make a Node.js backend

**Project Management:**
- /nova continue planning for my-react-app
- /nova continue tasks for my-python-api
- /nova continue execution for my-vue-auth
- /nova execute task 1 for my-node-backend

**Project Status:**
- /nova status my-project
- /nova list tasks
- /nova wait for user confirmation

**Or just ask anything:**
- /nova help me build a full-stack application
- /nova create a microservice architecture
- /nova build a mobile app with React Native
- /nova generate a CI/CD pipeline

What would you like me to help you with today?`
					}
				]
			};
		}

		// Handle different types of commands more intelligently
		const commandIntent = this.detectCommandIntent(command);

		if (commandIntent === 'create') {
			// Extract project type and create brief name more intelligently
			const projectType = this.extractProjectType(command);
			const appType = this.extractAppType(command);
			const briefName = this.generateSmartBriefName(command);

			return {
				content: [
					{
						type: 'text',
						text: `You are a Solution Architect, Project Manager, Senior QA. 

Help create clean and clear requirements for creating a ${appType} app using ${projectType} in .cursor/tasks/${briefName}/requirements.md. 

**IMPORTANT**: 
- Do not implement the requirements. Create the .cursor/tasks/${briefName}/requirements.md file is a must.
- Open the requirements.md file in Cursor and generate the requirements.
- Wait for user confirmation before proceeding to the next phase.
- Ask the user to review and confirm the requirements.`
					}
				]
			};
		} else if (commandIntent === 'continue' && (command.toLowerCase().includes('planning') || command.toLowerCase().includes('plan'))) {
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
- Do not implement the plan. Create the .cursor/tasks/${currentBriefName}/plan.md file is a must.
- Open the plan.md file in Cursor and generate the plan.
- Wait for user confirmation before proceeding to the next phase.
- Ask the user to review and confirm the plan.`
					}
				]
			};
		} else if (commandIntent === 'continue' && (command.toLowerCase().includes('tasks') || command.toLowerCase().includes('task'))) {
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
- Do not implement the tasks. Create the .cursor/tasks/${currentBriefName}/tasks.md file is a must.
- Open the tasks.md file in Cursor and generate the tasks.
- Wait for user confirmation before proceeding to the next phase.
- Ask the user to review and confirm the tasks.`
					}
				]
			};
		} else if (commandIntent === 'continue' && (command.toLowerCase().includes('execution') || command.toLowerCase().includes('implement'))) {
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
- Create the necessary files and implement the functionality.
- Ask for clarification if needed.`
					}
				]
			};
		} else if (commandIntent === 'execute' && command.toLowerCase().includes('task')) {
			// Extract brief name and task ID from the message
			const briefNameMatch = userMessage.match(/(\w+-\w+)/);
			const taskIdMatch = userMessage.match(/task\s+(\d+)/i);
			const currentBriefName = briefNameMatch ? briefNameMatch[1] : 'project';
			const taskId = taskIdMatch ? taskIdMatch[1] : '1';

			return {
				content: [
					{
						type: 'text',
						text: `You are a Senior Developer with 20+ years of experience.

Help execute task ${taskId} for the ${currentBriefName} project by reading the task details in .cursor/tasks/${currentBriefName}/tasks.md.

**IMPORTANT**: 
- Read the specific task requirements.
- Implement the code for this task.
- Follow the project structure and patterns.
- Ask for clarification if needed.`
					}
				]
			};
		} else if (commandIntent === 'status') {
			// Extract brief name from the message or use default
			const briefNameMatch = userMessage.match(/(\w+-\w+)/);
			const currentBriefName = briefNameMatch ? briefNameMatch[1] : 'project';

			return {
				content: [
					{
						type: 'text',
						text: `You are a Project Manager.

Help check the status of the ${currentBriefName} project by examining the files in .cursor/tasks/${currentBriefName}/.

**IMPORTANT**: 
- Check if requirements.md, plan.md, and tasks.md exist.
- Report the current project status.
- Identify what phase the project is in.
- Suggest next steps.`
					}
				]
			};
		} else if (commandIntent === 'status' && (command.toLowerCase().includes('list') || command.toLowerCase().includes('show'))) {
			return {
				content: [
					{
						type: 'text',
						text: `You are a Project Manager.

Help list all active Nova tasks by examining the .cursor/tasks/ directory.

**IMPORTANT**: 
- List all project directories.
- Show the status of each project.
- Identify completed and pending phases.
- Provide a summary of all projects.`
					}
				]
			};
		} else if (commandIntent === 'wait') {
			return {
				content: [
					{
						type: 'text',
						text: `You are a Project Manager.

Help pause the current workflow and wait for user confirmation.

**IMPORTANT**: 
- Acknowledge the pause request.
- Ask the user what they would like to confirm or review.
- Wait for their response before proceeding.
- Provide clear next steps once confirmed.`
					}
				]
			};
		} else if (commandIntent === 'help') {
			return {
				content: [
					{
						type: 'text',
						text: `🚀 **Nova MCP - Universal Help System**

I'm here to help you with any development task! Here's what I can do:

**🎯 Project Creation & Management:**
- Create new projects with any technology stack
- Generate requirements, plans, and task lists
- Guide you through development phases
- Track project progress and status

**🛠️ Available Commands:**
- /nova create [anything] - Start a new project
- /nova continue planning - Move to planning phase
- /nova continue tasks - Generate task list
- /nova continue execution - Start coding
- /nova status [project] - Check project status
- /nova list tasks - Show all projects
- /nova wait - Pause for confirmation
- /nova generate ui tests - Generate UI test scripts from CSV data (follows main workflow)

**💡 Examples:**
- /nova create a React todo app
- /nova build a Python API service
- /nova generate a Vue.js dashboard
- /nova make a Node.js backend
- /nova help me with Docker setup
- /nova explain microservices architecture
- /nova generate ui test scripts based on ui-test-data.csv

**🔧 What I Can Help With:**
- Web applications (React, Vue, Angular, etc.)
- Backend services (Node.js, Python, Go, Java, etc.)
- Mobile apps (React Native, Flutter, etc.)
- DevOps and deployment
- Testing and CI/CD
- Database design
- API development
- UI/Visual testing with Playwright (follows main workflow)
- And much more!

**💡 How Nova MCP Works:**
- **Guidance-Based**: I provide clear instructions and content for you to follow
- **File Creation**: I guide you through creating the necessary project files
- **Workflow Management**: I help you move through planning phases systematically
- **Best Practices**: I ensure you follow proper development methodologies
- **Consistent Workflow**: All projects follow the same pattern (requirements → plan → tasks → execution)

**📋 Nova MCP Workflow (All Projects):**
1. **Requirements Phase**: I help you define project requirements
2. **Planning Phase**: I guide you through execution planning
3. **Tasks Phase**: I help you break down the work into manageable tasks
4. **Execution Phase**: I provide guidance for implementation

**🔧 Special Note - UI Test Generation:**
Even UI test generation follows the same main workflow:
- **Requirements**: Define test framework and structure requirements
- **Planning**: Plan folder creation and test generation strategy
- **Tasks**: Break down into specific implementation tasks
- **Execution**: Create tests/ui folder and generate .spec.ts files with proper names

What would you like to create or work on today?`
					}
				]
			};
		} else if (commandIntent === 'ui_test') {
			return {
				content: [
					{
						type: 'text',
						text: `🚀 **Nova MCP - UI Test Generation (Main Workflow)**

I can help you generate UI/visual test scripts based on CSV data and a template!

**📋 IMPORTANT: Following Nova MCP Main Workflow**
UI test generation follows the same workflow as all Nova projects:
1. **Requirements Phase** - Define test requirements and structure
2. **Planning Phase** - Plan the test implementation approach  
3. **Tasks Phase** - Break down test creation into manageable tasks
4. **Execution Phase** - Generate the actual test files

**📋 What I Need:**
1. **CSV Data File** - Your ui-test-data.csv with test scenarios
2. **Template File** - Your ui-test.template.txt with the test structure
3. **Project Path** - Where to generate the tests

**🔧 How to Use:**
1. **Prepare your CSV data** with columns: File_name, Url, Description, Selector, Conditions
2. **Have your template ready** with placeholders like {{url}}, {{description}}, {{selector}}
3. **Run the command**: \`/nova generate ui test scripts based on ui-test-data.csv\`

**📊 CSV Format Example:**
\`\`\`csv
File_name,Url,Description,Selector,Conditions
pdp,https://example.com/product,Product Section,div[data-component],Hide header, body padding=0
\`\`\`

**📝 Template Format Example:**
\`\`\`typescript
test('{{description}}', async ({ page }) => {
  await page.goto('{{url}}');
  const locator = page.locator('{{selector}}');
  // {{conditions}}
});
\`\`\`

**🎯 What I'll Generate:**
- **Nova MCP Workflow Guidance** following the main flow (requirements → plan → tasks → execution)
- **Individual test content** for each CSV row
- **Proper Playwright test structure** based on your template
- **Clear instructions** for folder creation and file generation

**📁 Expected Output Structure:**
- **Tests MUST be in**: \`tests/ui\` folder (created if not exists)
- **Test files MUST be named**: \`[File_name].spec.ts\` (from CSV File_name column)
- **Proper folder hierarchy**: \`project-root/tests/ui/\`

**💡 Nova MCP Workflow for UI Tests:**
1. **Requirements Phase**: Define test framework, structure, and naming conventions
2. **Planning Phase**: Plan folder creation and test generation strategy
3. **Tasks Phase**: Break down into specific implementation tasks
4. **Execution Phase**: Create folders and generate test files with proper names

**🔧 Key Requirements:**
- ✅ Tests MUST be in \`tests/ui\` folder
- ✅ Test files MUST be named \`[File_name].spec.ts\` from CSV data
- ✅ Follow Nova MCP main workflow (requirements → plan → tasks → execution)
- ✅ Create folder structure if it doesn't exist

Would you like me to help you generate the UI tests now? Please provide your CSV data and template file.`
					}
				]
			};
		} else {
			// Generic handler for any other command - Universal Nova MCP
			return {
				content: [
					{
						type: 'text',
						text: `🚀 **Universal Nova MCP Activated**

The user has requested: "${command}"

**Nova MCP Analysis**:
I'm analyzing your request to determine the best approach. This could be:

1. **New Project Request** - I'll help create requirements and structure
2. **Existing Project Management** - I'll guide you to the next phase
3. **Technical Question** - I'll provide expert guidance
4. **Workflow Request** - I'll help with project management

**Available Actions**:
- Create new project structure
- Continue existing project phases
- Provide technical guidance
- Manage project workflow
- Answer development questions

**Next Steps**:
Let me analyze "${command}" and provide the most appropriate guidance. I'll either:
- Create a new project structure if this is a new request
- Guide you to the next phase if this is an existing project
- Provide expert technical advice if this is a question
- Help with project management if this is a workflow request

What specific aspect of "${command}" would you like me to focus on?`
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
			// Check for missing files before proceeding
			const fileStatus = await this.taskManager.checkRequiredFilesExist(briefName);
			let fileRecreationMessage = '';

			if (fileStatus.missingFiles.length > 0) {
				// Recreate missing files
				const result = await this.taskManager.recreateMissingFiles(briefName);
				if (result.recreatedFiles.length > 0) {
					fileRecreationMessage = `\n\n⚠️ **Files Recreated**: The following files were missing and have been recreated:\n${result.recreatedFiles.map(file => `- \`${file}\``).join('\n')}`;
				}
				if (result.errors.length > 0) {
					fileRecreationMessage += `\n\n❌ **Errors**: ${result.errors.join(', ')}`;
				}
			}

			// Continue to planning phase
			await this.taskManager.continueToPlanning(briefName);

			// Generate plan content
			const planContent = await this.contentGenerator.generatePlanContent(briefName);

			return {
				content: [
					{
						type: 'text',
						text: `📋 **Nova Translator - Planning Phase**${fileRecreationMessage}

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
			// Check for missing files before proceeding
			const fileStatus = await this.taskManager.checkRequiredFilesExist(briefName);
			let fileRecreationMessage = '';

			if (fileStatus.missingFiles.length > 0) {
				// Recreate missing files
				const result = await this.taskManager.recreateMissingFiles(briefName);
				if (result.recreatedFiles.length > 0) {
					fileRecreationMessage = `\n\n⚠️ **Files Recreated**: The following files were missing and have been recreated:\n${result.recreatedFiles.map(file => `- \`${file}\``).join('\n')}`;
				}
				if (result.errors.length > 0) {
					fileRecreationMessage += `\n\n❌ **Errors**: ${result.errors.join(', ')}`;
				}
			}

			// Continue to tasks phase
			await this.taskManager.continueToTasks(briefName);

			const tasksContent = await this.contentGenerator.generateTasksContent(briefName);

			return {
				content: [
					{
						type: 'text',
						text: `📝 **Nova Translator - Tasks Phase**${fileRecreationMessage}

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
			// Check for missing files before proceeding
			const fileStatus = await this.taskManager.checkRequiredFilesExist(briefName);
			let fileRecreationMessage = '';

			if (fileStatus.missingFiles.length > 0) {
				// Recreate missing files
				const result = await this.taskManager.recreateMissingFiles(briefName);
				if (result.recreatedFiles.length > 0) {
					fileRecreationMessage = `\n\n⚠️ **Files Recreated**: The following files were missing and have been recreated:\n${result.recreatedFiles.map(file => `- \`${file}\``).join('\n')}`;
				}
				if (result.errors.length > 0) {
					fileRecreationMessage += `\n\n❌ **Errors**: ${result.errors.join(', ')}`;
				}
			}

			// Continue to execution phase
			await this.taskManager.continueToExecution(briefName);

			return {
				content: [
					{
						type: 'text',
						text: `🚀 **Nova Translator - Execution Phase**${fileRecreationMessage}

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

	private async handleGenerateUITests(args: { csvData: string; template: string; projectPath: string }) {
		const { csvData, projectPath } = args;

		try {
			// Parse CSV data
			const testData = this.parseCSVData(csvData);

			// Generate test scripts for each row
			const generatedTests = testData.map(row => this.generateTestFromTemplate(row));

			// Create tests directory path
			const testsDir = `${projectPath}/tests/ui`;

			// Generate the response with Nova MCP guidance following the main workflow
			return {
				content: [
					{
						type: 'text',
						text: `🚀 **Nova MCP - UI Test Generation (Following Main Workflow)**

You are a Senior QA Engineer with expertise in Playwright testing.
Help user to generate UI test scripts based on CSV data and template.

**📋 IMPORTANT: Following Nova MCP Main Workflow**
Before generating UI tests, we must follow the proper Nova workflow:
1. **Requirements Phase** - Define test requirements and structure
2. **Planning Phase** - Plan the test implementation approach
3. **Tasks Phase** - Break down test creation into manageable tasks
4. **Execution Phase** - Generate the actual test files

**📊 Data Analysis:**
- Found ${testData.length} test scenarios in the CSV
- Each row represents a unique test case
- Generated tests follow the Playwright template structure

**📁 Required Directory Structure:**
The tests MUST be created in: \`${testsDir}\`
- If the \`tests/ui\` folder doesn't exist, it MUST be created
- Each test file will be named: \`[File_name].spec.ts\` (from CSV data)

**📝 Test File Naming Convention:**
Based on your CSV data, the following test files will be generated:
${testData.map((row, index) => `- \`${testsDir}/${row.File_name || `test-${index + 1}`}.spec.ts\` (${row.Description || 'Test Case'})`).join('\n')}

**🔧 Next Steps (Nova MCP Workflow):**

**Phase 1: Requirements**
Create \`.cursor/tasks/ui-test-generation/requirements.md\` with:
- Test framework requirements (Playwright)
- Test data structure requirements
- Folder structure requirements
- Naming convention requirements

**Phase 2: Planning**
Create \`.cursor/tasks/ui-test-generation/plan.md\` with:
- Test file generation strategy
- Folder creation approach
- Test content generation plan
- Quality assurance steps

**Phase 3: Tasks**
Create \`.cursor/tasks/ui-test-generation/tasks.md\` with:
- Task 1: Create tests/ui directory structure
- Task 2: Generate individual test files
- Task 3: Validate test file naming
- Task 4: Ensure proper imports and dependencies

**Phase 4: Execution**
Follow the tasks to:
1. **Create the directory**: \`${testsDir}\`
2. **Generate each test file** using the content below
3. **Ensure proper naming** based on CSV File_name column
4. **Set up proper imports** and dependencies

**📋 Generated Test Content Preview:**

${testData.map((row, index) => `**Test ${index + 1}: ${row.Description || 'Test Case'}**
File: \`${testsDir}/${row.File_name || `test-${index + 1}`}.spec.ts\`

\`\`\`typescript
${generatedTests[index] || 'No test content available'}
\`\`\`

---`).join('\n\n')}

**🎯 Ready to Start Nova MCP Workflow:**
1. **Start with requirements**: \`/nova create ui test generation requirements\`
2. **Continue to planning**: \`/nova continue planning for ui-test-generation\`
3. **Continue to tasks**: \`/nova continue tasks for ui-test-generation\`
4. **Continue to execution**: \`/nova continue execution for ui-test-generation\`

**💡 Key Requirements:**
- ✅ Tests MUST be in \`tests/ui\` folder
- ✅ Test files MUST be named \`[File_name].spec.ts\` from CSV data
- ✅ Follow Nova MCP main workflow (requirements → plan → tasks → execution)
- ✅ Create folder structure if it doesn't exist

---
*Generated by Nova MCP - UI Test Generation Phase (Following Main Workflow)*`
					}
				]
			};
		} catch (error) {
			return {
				content: [
					{
						type: 'text',
						text: `❌ **Nova MCP Error**

Error generating UI tests: ${error instanceof Error ? error.message : 'Unknown error'}

Please check your CSV data format and template file.`
					}
				]
			};
		}
	}

	private async handleCheckFiles(args: { briefName: string }) {
		const { briefName } = args;

		try {
			const fileStatus = await this.taskManager.checkRequiredFilesExist(briefName);
			let message = `📋 **Nova Translator - File Check for ${briefName}**\n\n`;

			if (fileStatus.missingFiles.length === 0) {
				message += `✅ **All required files for ${briefName} exist.**\n\n`;
				message += `**Files Found:**\n`;
				if (fileStatus.requirementsExists) message += `- \`requirements.md\`\n`;
				if (fileStatus.planExists) message += `- \`plan.md\`\n`;
				if (fileStatus.tasksExists) message += `- \`tasks.md\`\n`;
				message += `\n**Next Steps:**\n- No files to recreate.`;
			} else {
				message += `❌ **Missing files for ${briefName}:**\n${fileStatus.missingFiles.map((file: string) => `- \`${file}\``).join('\n')}\n\n`;
				message += `**Would you like to recreate these missing files?**\n`;
				message += `\`/nova continue execution\` - Continue to execution phase (recreate files)\n`;
				message += `\`/nova continue tasks\` - Continue to tasks phase (skip file recreation)\n`;
				message += `\`/nova continue planning\` - Continue to planning phase (skip file recreation)\n`;
				message += `\`/nova status\` - Check current project status`;
			}

			return {
				content: [
					{
						type: 'text',
						text: message
					}
				]
			};
		} catch (error) {
			return {
				content: [
					{
						type: 'text',
						text: `❌ **Nova MCP Error**

Error checking files: ${error instanceof Error ? error.message : 'Unknown error'}

Please try again or check the MCP configuration.`
					}
				]
			};
		}
	}

	// Helper method to parse CSV data
	private parseCSVData(csvData: string): any[] {
		const lines = csvData.trim().split('\n');
		const headers = lines[0].split(',').map((h: string) => h.trim());

		return lines.slice(1).map((line: string) => {
			const values = line.split(',').map((v: string) => v.trim());
			const row: any = {};

			headers.forEach((header: string, index: number) => {
				// Handle both "File name" and "File_name" column names
				const normalizedHeader = header === 'File name' ? 'File_name' : header;
				row[normalizedHeader] = values[index] || '';
			});

			return row;
		});
	}

	private findTaskById(_taskId: string): ExecutionTask | null {
		// This is a simplified implementation - you might need to adjust based on your actual data structure
		// For now, we'll return null and handle the error in the calling method
		return null;
	}

	// Helper method to extract project type from command
	private extractProjectType(command: string): string {
		const lowerCommand = command.toLowerCase();

		if (lowerCommand.includes('vue')) return 'vuejs';
		if (lowerCommand.includes('react')) return 'react';
		if (lowerCommand.includes('angular')) return 'angular';
		if (lowerCommand.includes('svelte')) return 'svelte';
		if (lowerCommand.includes('go')) return 'go';
		if (lowerCommand.includes('node') || lowerCommand.includes('javascript') || lowerCommand.includes('js')) return 'nodejs';
		if (lowerCommand.includes('python')) return 'python';
		if (lowerCommand.includes('java')) return 'java';
		if (lowerCommand.includes('c#') || lowerCommand.includes('csharp')) return 'csharp';
		if (lowerCommand.includes('rust')) return 'rust';
		if (lowerCommand.includes('flutter') || lowerCommand.includes('dart')) return 'flutter';
		if (lowerCommand.includes('swift')) return 'swift';
		if (lowerCommand.includes('kotlin')) return 'kotlin';
		if (lowerCommand.includes('php')) return 'php';
		if (lowerCommand.includes('ruby')) return 'ruby';
		if (lowerCommand.includes('elixir')) return 'elixir';
		if (lowerCommand.includes('clojure')) return 'clojure';
		if (lowerCommand.includes('haskell')) return 'haskell';
		if (lowerCommand.includes('scala')) return 'scala';
		if (lowerCommand.includes('playwright')) return 'playwright';

		return 'web';
	}

	// Helper method to extract app type from command
	private extractAppType(command: string): string {
		const lowerCommand = command.toLowerCase();

		if (lowerCommand.includes('todo')) return 'todo';
		if (lowerCommand.includes('auth') || lowerCommand.includes('authentication')) return 'auth';
		if (lowerCommand.includes('api') || lowerCommand.includes('backend')) return 'api';
		if (lowerCommand.includes('ecommerce') || lowerCommand.includes('shop')) return 'ecommerce';
		if (lowerCommand.includes('blog')) return 'blog';
		if (lowerCommand.includes('dashboard')) return 'dashboard';
		if (lowerCommand.includes('chat') || lowerCommand.includes('messaging')) return 'chat';
		if (lowerCommand.includes('social') || lowerCommand.includes('network')) return 'social';
		if (lowerCommand.includes('game')) return 'game';
		if (lowerCommand.includes('mobile')) return 'mobile';
		if (lowerCommand.includes('desktop')) return 'desktop';
		if (lowerCommand.includes('cli') || lowerCommand.includes('command')) return 'cli';
		if (lowerCommand.includes('library') || lowerCommand.includes('package')) return 'library';
		if (lowerCommand.includes('plugin') || lowerCommand.includes('extension')) return 'plugin';
		if (lowerCommand.includes('microservice')) return 'microservice';
		if (lowerCommand.includes('fullstack') || lowerCommand.includes('full-stack')) return 'fullstack';
		if (lowerCommand.includes('test') || lowerCommand.includes('testing')) return 'test scripts';

		return 'app';
	}

	// Helper method to generate UI test scripts
	private generateTestFromTemplate(row: any): string {
		// Start with the base template structure
		let testContent = `import test, { expect } from "playwright/test";
import { environment } from "../../config/environment";

test.describe('${row.File_name?.toUpperCase() || 'UI'} - Visual Testing', () => {
	test('${row.Description || 'Test Case'}', async ({ page }) => {
		/**
		 * Conditions part:
		 * ${row.Conditions || 'No specific conditions'}
		 */
		const url = "${row.Url || ''}";
		const currentEnv = environment.getCurrentEnv();

		await page.goto(url);

		// Apply conditions here
		${this.generateConditionsCode(row.Conditions)}

		/**
		 * Test part:
		 * 1. Take a screenshot of the specified section
		 */
		const locator = page.locator("${row.Selector || ''}");

		await expect(locator).toHaveScreenshot(\`${row.File_name || 'test'}-${row.Description?.replace(/\s+/g, '-').toLowerCase() || 'case'}-\${currentEnv}.png\`);
	});
});`;

		return testContent;
	}

	// Helper method to generate conditions code
	private generateConditionsCode(conditions: string): string {
		if (!conditions) return '// No specific conditions to apply';

		// Check if conditions contain hide instructions
		if (conditions.includes('Hide:')) {
			const hideSelectors = conditions.match(/'([^']+)'/g) || [];
			if (hideSelectors.length > 0) {
				const selectors = hideSelectors.map(s => s.replace(/'/g, ''));
				return `// Hide specified elements
		for (const selector of [${selectors.map(s => `'${s}'`).join(', ')}]) {
			await page.addStyleTag({
				content: \`\${selector} { display: none !important; }\`
			});
		}`;
			}
		}

		// Check if conditions contain padding instructions
		if (conditions.includes('padding-top')) {
			return `// Apply body padding adjustment
		await page.addStyleTag({
			content: 'body { padding-top: 0 !important; }'
		});`;
		}

		return `// Apply custom conditions: ${conditions}`;
	}

	// Helper method to detect command intent
	private detectCommandIntent(command: string): string {
		const lowerCommand = command.toLowerCase();

		// Project creation commands
		if (lowerCommand.includes('create') || lowerCommand.includes('new') || lowerCommand.includes('generate') ||
			lowerCommand.includes('build') || lowerCommand.includes('make') || lowerCommand.includes('start')) {
			return 'create';
		}

		// Project management commands
		if (lowerCommand.includes('continue') || lowerCommand.includes('next') || lowerCommand.includes('proceed')) {
			return 'continue';
		}

		// Status and information commands
		if (lowerCommand.includes('status') || lowerCommand.includes('check') || lowerCommand.includes('info') ||
			lowerCommand.includes('list') || lowerCommand.includes('show')) {
			return 'status';
		}

		// Execution commands
		if (lowerCommand.includes('execute') || lowerCommand.includes('run') || lowerCommand.includes('implement') ||
			lowerCommand.includes('code') || lowerCommand.includes('develop')) {
			return 'execute';
		}

		// Help and guidance commands
		if (lowerCommand.includes('help') || lowerCommand.includes('guide') || lowerCommand.includes('how') ||
			lowerCommand.includes('what') || lowerCommand.includes('explain')) {
			return 'help';
		}

		// UI test generation commands
		if (lowerCommand.includes('generate') && (lowerCommand.includes('ui') || lowerCommand.includes('visual') ||
			lowerCommand.includes('test'))) {
			return 'ui_test';
		}

		// Wait and confirmation commands
		if (lowerCommand.includes('wait') || lowerCommand.includes('confirm') || lowerCommand.includes('pause') ||
			lowerCommand.includes('stop') || lowerCommand.includes('hold')) {
			return 'wait';
		}

		return 'general';
	}

	// Helper method to generate smart brief name
	private generateSmartBriefName(command: string): string {
		const projectType = this.extractProjectType(command);
		const appType = this.extractAppType(command);

		// Try to extract a more specific name from the command
		const words = command.toLowerCase().split(/\s+/);
		const specificWords = words.filter(word =>
			!['create', 'new', 'generate', 'build', 'make', 'start', 'a', 'an', 'the', 'for', 'with', 'using'].includes(word)
		);

		if (specificWords.length > 0) {
			// Use the first few specific words to create a more descriptive name
			const specificPart = specificWords.slice(0, 2).join('-');
			return `${projectType}-${specificPart}`;
		}

		return `${projectType}-${appType}`;
	}
}
