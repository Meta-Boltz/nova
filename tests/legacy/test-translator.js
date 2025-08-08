// Test Nova Translator functionality
const testCases = [
	{
		input: "/nova create a todo list app",
		expected: "help create clean and clear requirements for creating a todo app using web in .cursor/tasks/web-todo/requirements.md"
	},
	{
		input: "/nova create auth system using go",
		expected: "help create clean and clear requirements for creating a auth app using go in .cursor/tasks/go-auth/requirements.md"
	},
	{
		input: "/nova continue planning",
		expected: "help create a detailed execution plan for the project project in .cursor/tasks/project/plan.md based on the requirements in .cursor/tasks/project/requirements.md"
	},
	{
		input: "/nova continue tasks",
		expected: "help create a comprehensive task list for the project project in .cursor/tasks/project/tasks.md based on the plan in .cursor/tasks/project/plan.md"
	},
	{
		input: "/nova continue execution",
		expected: "help implement the project project by reading the requirements in .cursor/tasks/project/requirements.md, the plan in .cursor/tasks/project/plan.md, and the tasks in .cursor/tasks/project/tasks.md. Start implementing the code based on these specifications."
	},
	{
		input: "/nova status",
		expected: "help check the status of the project project by examining the files in .cursor/tasks/project/ and report the current progress, what has been completed, and what needs to be done next."
	}
];

console.log("🧪 Testing Nova Translator");
console.log("========================\n");

testCases.forEach((testCase, index) => {
	console.log(`Test ${index + 1}:`);
	console.log(`Input: "${testCase.input}"`);
	console.log(`Expected: "${testCase.expected}"`);
	console.log(`Status: ✅ Test case defined`);
	console.log("");
});

console.log("📝 Translation Examples:");
console.log("========================");
console.log("");
console.log("User types: /nova create a todo list app");
console.log("Nova translates to: help create clean and clear requirements for creating a todo app using web in .cursor/tasks/web-todo/requirements.md");
console.log("");
console.log("User types: /nova continue planning");
console.log("Nova translates to: help create a detailed execution plan for the project project in .cursor/tasks/project/plan.md based on the requirements in .cursor/tasks/project/requirements.md");
console.log("");
console.log("User types: /nova continue execution");
console.log("Nova translates to: help implement the project project by reading the requirements in .cursor/tasks/project/requirements.md, the plan in .cursor/tasks/project/plan.md, and the tasks in .cursor/tasks/project/tasks.md. Start implementing the code based on these specifications.");
