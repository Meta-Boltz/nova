import { v4 as uuidv4 } from 'uuid';
import { NovaTask, ExecutionTask, PHASES } from '../types.js';
import { FileManager } from './fileManager.js';
import { AIProcessor } from './aiProcessor.js';

export class TaskManager {
	private tasks: Map<string, NovaTask>;
	private fileManager: FileManager;
	private aiProcessor: AIProcessor;

	constructor() {
		this.tasks = new Map();
		this.fileManager = new FileManager();
		this.aiProcessor = AIProcessor.getInstance();
	}

	async createNewTask(userRequest: string, briefName: string): Promise<NovaTask> {
		const task: NovaTask = {
			id: uuidv4(),
			name: userRequest,
			briefName,
			status: 'requirements',
			createdAt: new Date(),
			updatedAt: new Date()
		};

		this.tasks.set(briefName, task);

		// Generate requirements content
		const requirementsContent = await this.aiProcessor.generateRequirements(userRequest, briefName);
		await this.fileManager.createRequirementsFile(briefName, requirementsContent);

		return task;
	}

	async continueToPlanning(briefName: string): Promise<void> {
		const task = this.tasks.get(briefName);
		if (!task) {
			throw new Error(`Task ${briefName} not found`);
		}

		task.status = 'planning';
		task.updatedAt = new Date();

		// Check and recreate missing files before proceeding
		const fileStatus = await this.fileManager.checkRequiredFilesExist(briefName);
		if (!fileStatus.requirementsExists) {
			// Recreate requirements file if missing
			const requirementsContent = await this.aiProcessor.generateRequirements(task.name, briefName);
			await this.fileManager.createRequirementsFile(briefName, requirementsContent);
		}

		// Read requirements and generate plan
		const requirementsContent = await this.fileManager.readRequirementsFile(briefName);
		const planContent = await this.aiProcessor.generatePlan(requirementsContent);
		await this.fileManager.createPlanFile(briefName, planContent);
	}

	async continueToTasks(briefName: string): Promise<void> {
		const task = this.tasks.get(briefName);
		if (!task) {
			throw new Error(`Task ${briefName} not found`);
		}

		task.status = 'tasks';
		task.updatedAt = new Date();

		// Check and recreate missing files before proceeding
		const fileStatus = await this.fileManager.checkRequiredFilesExist(briefName);

		// Ensure requirements exist
		if (!fileStatus.requirementsExists) {
			const requirementsContent = await this.aiProcessor.generateRequirements(task.name, briefName);
			await this.fileManager.createRequirementsFile(briefName, requirementsContent);
		}

		// Ensure plan exists
		if (!fileStatus.planExists) {
			const requirementsContent = await this.fileManager.readRequirementsFile(briefName);
			const planContent = await this.aiProcessor.generatePlan(requirementsContent);
			await this.fileManager.createPlanFile(briefName, planContent);
		}

		// Read plan and generate tasks
		const planContent = await this.fileManager.readPlanFile(briefName);
		const tasks = await this.aiProcessor.generateTasks(planContent);
		const tasksContent = await this.fileManager.generateTasksTemplate(tasks);
		await this.fileManager.createTasksFile(briefName, tasksContent);
	}

	async continueToExecution(briefName: string): Promise<void> {
		const task = this.tasks.get(briefName);
		if (!task) {
			throw new Error(`Task ${briefName} not found`);
		}

		task.status = 'executing';
		task.updatedAt = new Date();

		// Check and recreate missing files before proceeding
		const fileStatus = await this.fileManager.checkRequiredFilesExist(briefName);

		// Ensure all required files exist
		if (!fileStatus.requirementsExists) {
			const requirementsContent = await this.aiProcessor.generateRequirements(task.name, briefName);
			await this.fileManager.createRequirementsFile(briefName, requirementsContent);
		}

		if (!fileStatus.planExists) {
			const requirementsContent = await this.fileManager.readRequirementsFile(briefName);
			const planContent = await this.aiProcessor.generatePlan(requirementsContent);
			await this.fileManager.createPlanFile(briefName, planContent);
		}

		if (!fileStatus.tasksExists) {
			const planContent = await this.fileManager.readPlanFile(briefName);
			const tasks = await this.aiProcessor.generateTasks(planContent);
			const tasksContent = await this.fileManager.generateTasksTemplate(tasks);
			await this.fileManager.createTasksFile(briefName, tasksContent);
		}
	}

	async executeTask(task: ExecutionTask, briefName: string): Promise<void> {
		task.status = 'executing';

		// Log the task execution
		await this.fileManager.createLogFile(briefName, `Started executing task: ${task.title}`);

		// Simulate task execution
		await new Promise(resolve => setTimeout(resolve, 1000));

		task.status = 'completed';

		await this.fileManager.createLogFile(briefName, `Completed task: ${task.title}`);
	}

	async getTaskStatus(briefName: string): Promise<string> {
		const task = this.tasks.get(briefName);
		if (!task) {
			throw new Error(`Task ${briefName} not found`);
		}

		return task.status;
	}

	async getActiveTasks(): Promise<NovaTask[]> {
		return Array.from(this.tasks.values());
	}

	async getTask(briefName: string): Promise<NovaTask | null> {
		return this.tasks.get(briefName) || null;
	}

	async updateTaskStatus(briefName: string, status: NovaTask['status']): Promise<void> {
		const task = this.tasks.get(briefName);
		if (!task) {
			throw new Error(`Task ${briefName} not found`);
		}

		task.status = status;
		task.updatedAt = new Date();
	}

	async deleteTask(briefName: string): Promise<void> {
		this.tasks.delete(briefName);
		await this.fileManager.cleanupTaskDirectory(briefName);
	}

	async getTaskProgress(briefName: string): Promise<{
		phase: string;
		progress: number;
		totalTasks: number;
		completedTasks: number;
		currentTask?: ExecutionTask | undefined;
	}> {
		const task = this.tasks.get(briefName);
		if (!task) {
			throw new Error(`Task ${briefName} not found`);
		}

		// Calculate progress based on phase
		let progress = 0;
		let totalTasks = 0;
		let completedTasks = 0;
		let currentTask: ExecutionTask | undefined;

		switch (task.status) {
			case 'requirements':
				progress = 25;
				break;
			case 'planning':
				progress = 50;
				break;
			case 'tasks':
				progress = 75;
				break;
			case 'executing':
				progress = 90;
				break;
			case 'completed':
				progress = 100;
				break;
		}

		return {
			phase: task.status,
			progress,
			totalTasks,
			completedTasks,
			currentTask
		};
	}

	async failTask(task: ExecutionTask, _error: string): Promise<void> {
		task.status = 'failed';
	}

	async retryTask(task: ExecutionTask): Promise<void> {
		task.status = 'pending';
	}

	async getTaskHistory(briefName: string): Promise<string[]> {
		return await this.fileManager.readLogFile(briefName);
	}

	async backupTask(briefName: string): Promise<string> {
		return await this.fileManager.backupTaskDirectory(briefName);
	}

	async restoreTask(_briefName: string, _backupPath: string): Promise<void> {
		// Implementation for restoring from backup
		// This would involve copying files from backup to current task directory
	}

	generateStatusMessage(_briefName: string, phase: string): string {
		const phaseInfo = PHASES[phase as keyof typeof PHASES];
		if (!phaseInfo) {
			return `Current phase: ${phase}`;
		}

		return `**Phase**: ${phaseInfo.phase}
**Description**: ${phaseInfo.description}
**Roles**: ${phaseInfo.roles.join(', ')}`;
	}

	async getTaskFiles(briefName: string): Promise<string[]> {
		return await this.fileManager.getTaskFiles(briefName);
	}

	// New public methods for file checking and recreation
	async checkRequiredFilesExist(briefName: string): Promise<{
		requirementsExists: boolean;
		planExists: boolean;
		tasksExists: boolean;
		missingFiles: string[];
	}> {
		return await this.fileManager.checkRequiredFilesExist(briefName);
	}

	async recreateMissingFiles(briefName: string, userRequest?: string): Promise<{
		recreatedFiles: string[];
		errors: string[];
	}> {
		return await this.fileManager.recreateMissingFiles(briefName, userRequest);
	}

	async validateTask(briefName: string): Promise<{
		isValid: boolean;
		errors: string[];
		warnings: string[];
	}> {
		const errors: string[] = [];
		const warnings: string[] = [];

		const task = this.tasks.get(briefName);
		if (!task) {
			errors.push(`Task ${briefName} not found`);
			return { isValid: false, errors, warnings };
		}

		// Check if required files exist
		const files = await this.fileManager.getTaskFiles(briefName);
		const requiredFiles = ['requirements.md'];

		for (const requiredFile of requiredFiles) {
			if (!files.includes(requiredFile)) {
				errors.push(`Missing required file: ${requiredFile}`);
			}
		}

		// Check task status consistency
		if (task.status === 'planning' && !files.includes('plan.md')) {
			warnings.push('Planning phase but no plan.md file found');
		}

		if (task.status === 'tasks' && !files.includes('tasks.md')) {
			warnings.push('Tasks phase but no tasks.md file found');
		}

		return {
			isValid: errors.length === 0,
			errors,
			warnings
		};
	}
}
