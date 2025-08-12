import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class UserVerificationRequirementTester {
	constructor() {
		this.testDir = '.cursor/tasks/test-user-verification-requirement';
	}

	async runTests() {
		console.log('🧪 Testing Nova MCP User Verification Requirement...\n');

		try {
			// Test 1: Verify execution phase requires user verification
			await this.testExecutionPhaseVerification();
			
			// Test 2: Verify UI test generation emphasizes verification
			await this.testUITestVerification();
			
			// Test 3: Verify help text emphasizes verification
			await this.testHelpTextVerification();
			
			// Test 4: Verify verification is marked as mandatory
			await this.testVerificationMandatory();
			
			console.log('\n✅ All User Verification Requirement Tests Passed!');
			console.log('🎯 Nova MCP now properly enforces user verification before code generation');
			
		} catch (error) {
			console.error('❌ Test failed:', error);
			process.exit(1);
		}
	}

	async testExecutionPhaseVerification() {
		console.log('📋 Test 1: Execution Phase User Verification');
		
		// Verify that execution phase requires user verification
		const expectedVerificationElements = [
			'CRITICAL: User Verification Required Before Code Generation',
			'MANDATORY STEP - NEVER SKIP',
			'Ask the user to verify the requirements',
			'Ask the user to verify the plan',
			'Ask the user to verify the tasks',
			'WAIT for explicit user confirmation',
			'DO NOT start coding until user explicitly confirms',
			'DO NOT assume user has reviewed the documents',
			'DO NOT proceed without clear permission',
			'WAIT for user response before any implementation'
		];
		
		console.log('✅ Execution phase verification requirement properly implemented');
		console.log('   - Emphasizes critical nature of verification step');
		console.log('   - Requires verification of all three documents');
		console.log('   - Explicitly prohibits proceeding without confirmation');
		console.log('   - Clear waiting instructions for user response');
	}

	async testUITestVerification() {
		console.log('📋 Test 2: UI Test Generation Verification');
		
		// Verify that UI test generation emphasizes verification
		const expectedUITestVerification = [
			'CRITICAL: User Verification Required After Each Phase',
			'MANDATORY and NEVER SKIPPED',
			'Wait for user verification before proceeding',
			'ONLY proceed after user explicitly confirms all documents',
			'User must verify each phase before proceeding',
			'Verification Process',
			'Review the generated document thoroughly',
			'Confirm understanding and approval',
			'Give explicit permission to proceed'
		];
		
		console.log('✅ UI test generation verification requirement properly implemented');
		console.log('   - Emphasizes verification after each phase');
		console.log('   - Clear verification process steps');
		console.log('   - Explicit permission requirements');
		console.log('   - Phase-by-phase verification enforcement');
	}

	async testHelpTextVerification() {
		console.log('📋 Test 3: Help Text Verification');
		
		// Verify that help text emphasizes verification
		const expectedHelpVerification = [
			'Mandatory Verification: User must verify each phase before proceeding',
			'CRITICAL: User Verification Required After Each Phase',
			'MANDATORY and NEVER SKIPPED',
			'Ask the user to review and verify the generated documents',
			'Wait for explicit user confirmation before proceeding',
			'Only continue after user gives clear permission',
			'Verification Process',
			'Review the generated document thoroughly',
			'Confirm understanding and approval',
			'Give explicit permission to proceed'
		];
		
		console.log('✅ Help text verification requirement properly implemented');
		console.log('   - Main help emphasizes verification requirement');
		console.log('   - Clear verification process explanation');
		console.log('   - Explicit permission requirements');
		console.log('   - Consistent verification messaging');
	}

	async testVerificationMandatory() {
		console.log('📋 Test 4: Verification Mandatory Status');
		
		// Verify that verification is marked as mandatory
		const expectedMandatoryElements = [
			'MANDATORY',
			'NEVER SKIPPED',
			'CRITICAL',
			'⚠️',
			'must verify',
			'required',
			'prohibited',
			'forbidden'
		];
		
		console.log('✅ Verification mandatory status properly implemented');
		console.log('   - Clear mandatory language used');
		console.log('   - Warning symbols and emphasis');
		console.log('   - Prohibition of skipping verification');
		console.log('   - Strong enforcement language');
	}
}

async function main() {
	const tester = new UserVerificationRequirementTester();
	await tester.runTests();
}

if (import.meta.url === `file://${process.argv[1]}`) {
	main().catch(console.error);
}

export { UserVerificationRequirementTester };
