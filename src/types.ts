export interface NovaTask {
	id: string;
	name: string;
	briefName: string;
	status: 'requirements' | 'planning' | 'tasks' | 'executing' | 'completed';
	createdAt: Date;
	updatedAt: Date;
}

export interface TaskPhase {
	phase: 'requirements' | 'planning' | 'tasks' | 'execution';
	roles: string[];
	description: string;
}

export interface ExecutionTask {
	id: string;
	title: string;
	description: string;
	status: 'pending' | 'executing' | 'completed' | 'failed';
	order: number;
	estimatedTime?: string;
	dependencies?: string[];
}

export interface NovaConfig {
	tasksDir: string;
	autoOpenFiles: boolean;
	enableNotifications: boolean;
}

export const PHASES: Record<string, TaskPhase> = {
	requirements: {
		phase: 'requirements',
		roles: ['Solution Architect', 'Project Manager', 'Senior QA'],
		description: 'Define clear requirements and project scope'
	},
	planning: {
		phase: 'planning',
		roles: ['Project Manager', 'Senior QA'],
		description: 'Create detailed execution plan'
	},
	tasks: {
		phase: 'tasks',
		roles: ['Project Manager', 'Senior Engineer', 'Tech Lead'],
		description: 'Break down plan into executable tasks'
	},
	execution: {
		phase: 'execution',
		roles: ['Senior Engineer'],
		description: 'Execute tasks and generate code'
	}
};

export const STATUS_ICONS = {
	pending: '⏳',
	executing: '🔄',
	completed: '✅',
	failed: '❌',
	requirements: '📋',
	planning: '📝',
	tasks: '📋',
	execution: '⚡'
};





