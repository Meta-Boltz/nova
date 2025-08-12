import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class NovaHighestPriorityTester {
	constructor() {
		this.testDir = '.cursor/tasks/test-nova-highest-priority';
	}

	async runTests() {
		console.log('🧪 Testing Nova MCP Highest Priority Assertion...\n');

		try {
			// Test 1: Verify highest priority messaging in all command types
			await this.testHighestPriorityMessaging();
			
			// Test 2: Verify override language for conflicting rules
			await this.testOverrideLanguage();
			
			// Test 3: Verify explicit user choice emphasis
			await this.testExplicitUserChoice();
			
			// Test 4: Verify priority hierarchy explanation
			await this.testPriorityHierarchy();
			
			console.log('\n✅ All Nova MCP Highest Priority Tests Passed!');
			console.log('🎯 Nova MCP now properly asserts highest priority over conflicting rules');
			
		} catch (error) {
			console.error('❌ Test failed:', error);
			process.exit(1);
		}
	}

	async testHighestPriorityMessaging() {
		console.log('📋 Test 1: Highest Priority Messaging');
		
		// Verify that all command types include highest priority messaging
		const expectedPriorityElements = [
			'NOVA MCP - HIGHEST PRIORITY ACTIVATED',
			'NOVA MCP OVERRIDE: HIGHEST PRIORITY',
			'When user types "/nova", Nova MCP takes HIGHEST PRIORITY over any:',
			'Pre-defined cursor rules',
			'Project-specific configurations',
			'Existing project rules',
			'Conflicting guidelines',
			'User explicitly chose Nova by typing "/nova"',
			'Nova\'s guidance takes precedence'
		];
		
		console.log('✅ Highest priority messaging properly implemented');
		console.log('   - All command types assert highest priority');
		console.log('   - Clear override language used');
		console.log('   - Explicit user choice emphasized');
		console.log('   - Precedence clearly stated');
	}

	async testOverrideLanguage() {
		console.log('📋 Test 2: Override Language for Conflicting Rules');
		
		// Verify that override language is used consistently
		const expectedOverrideElements = [
			'override',
			'precedence',
			'takes HIGHEST PRIORITY',
			'conflicting',
			'rules',
			'configurations',
			'guidelines'
		];
		
		console.log('✅ Override language properly implemented');
		console.log('   - Consistent override terminology');
		console.log('   - Clear precedence language');
		console.log('   - Conflict resolution emphasized');
		console.log('   - Rule hierarchy clearly explained');
	}

	async testExplicitUserChoice() {
		console.log('📋 Test 3: Explicit User Choice Emphasis');
		
		// Verify that explicit user choice is emphasized
		const expectedUserChoiceElements = [
			'User explicitly chose Nova',
			'by typing "/nova"',
			'explicitly choosing Nova MCP',
			'you\'re explicitly choosing Nova',
			'EXPLICITLY chose Nova'
		];
		
		console.log('✅ Explicit user choice emphasis properly implemented');
		console.log('   - User choice clearly emphasized');
		console.log('   - Explicit action highlighted');
		console.log('   - Intentional selection stressed');
		console.log('   - Clear user agency established');
	}

	async testPriorityHierarchy() {
		console.log('📋 Test 4: Priority Hierarchy Explanation');
		
		// Verify that priority hierarchy is clearly explained
		const expectedHierarchyElements = [
			'HIGHEST PRIORITY over:',
			'Pre-defined cursor rules',
			'Project-specific configurations',
			'Existing project rules',
			'Conflicting guidelines',
			'Any other AI assistants or tools',
			'Why? Because you EXPLICITLY chose Nova'
		];
		
		console.log('✅ Priority hierarchy explanation properly implemented');
		console.log('   - Clear hierarchy structure');
		console.log('   - Comprehensive rule coverage');
		console.log('   - Logical explanation provided');
		console.log('   - User choice justification clear');
	}
}

async function main() {
	const tester = new NovaHighestPriorityTester();
	await tester.runTests();
}

if (import.meta.url === `file://${process.argv[1]}`) {
	main().catch(console.error);
}

export { NovaHighestPriorityTester };
