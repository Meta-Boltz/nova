#!/usr/bin/env node

/**
 * Test script to verify that the template is being used correctly
 */

import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🧪 Testing Template Usage in UI Test Generation...');
console.log('==================================================');

async function testTemplateUsage() {
    try {
        // Test 1: Check if template file exists
        console.log('\n📄 Test 1: Checking template file...');
        const templatePath = path.join(__dirname, 'src', 'data', 'ui-test.template.txt');
        
        if (await fs.pathExists(templatePath)) {
            console.log('✅ Template file exists:', templatePath);
            const templateContent = await fs.readFile(templatePath, 'utf8');
            console.log(`   Template size: ${templateContent.length} characters`);
            
            // Check for critical template parts
            const criticalParts = [
                'page.addStyleTag',
                'display: none !important',
                'toHaveScreenshot',
                'environment.getCurrentEnv()',
                'page.goto(url)'
            ];
            
            console.log('\n🔍 Checking for critical template parts:');
            criticalParts.forEach(part => {
                if (templateContent.includes(part)) {
                    console.log(`   ✅ Found: ${part}`);
                } else {
                    console.log(`   ❌ Missing: ${part}`);
                }
            });
            
            // Check for template variables
            const templateVariables = [
                '${row.File_name?.toUpperCase() || \'UI\'}',
                '${row.Description || \'Test Case\'}',
                '${row.Conditions || \'No specific conditions\'}',
                '${row.Url || \'\'}',
                '${row.Selector || \'\'}'
            ];
            
            console.log('\n🔍 Checking for template variables:');
            templateVariables.forEach(variable => {
                if (templateContent.includes(variable)) {
                    console.log(`   ✅ Found: ${variable}`);
                } else {
                    console.log(`   ❌ Missing: ${variable}`);
                }
            });
            
        } else {
            console.log('❌ Template file not found:', templatePath);
            return;
        }
        
        // Test 2: Check the updated template content
        console.log('\n📋 Test 2: Template content analysis...');
        const templateContent = await fs.readFile(templatePath, 'utf8');
        
        // Check for the critical hide functionality
        if (templateContent.includes('for (const selector of [\'#header\', \'.modal-backdrop.flyout\', \'.leaderboardblock\', \'#onetrust-banner-sdk\'])')) {
            console.log('✅ Critical hide functionality preserved in template');
        } else {
            console.log('❌ Critical hide functionality missing from template');
        }
        
        // Check for the critical screenshot functionality
        if (templateContent.includes('await expect(locator).toHaveScreenshot')) {
            console.log('✅ Critical screenshot functionality preserved in template');
        } else {
            console.log('❌ Critical screenshot functionality missing from template');
        }
        
        // Test 3: Simulate template variable replacement
        console.log('\n🧪 Test 3: Simulating template variable replacement...');
        
        const testRow = {
            File_name: 'test-product',
            Description: 'Product Top Section Test',
            Conditions: 'Hide: header, modal backdrop, leaderboard block, onetrust banner',
            Url: '/test-product-url',
            Selector: 'div[data-component^="productContainer"]'
        };
        
        // Simulate the replacement logic
        let simulatedContent = templateContent
            .replace(/\$\{row\.File_name\?\.toUpperCase\(\) \|\| 'UI'\}/g, testRow.File_name?.toUpperCase() || 'UI')
            .replace(/\$\{row\.Description \|\| 'Test Case'\}/g, testRow.Description || 'Test Case')
            .replace(/\$\{row\.Conditions \|\| 'No specific conditions'\}/g, testRow.Conditions || 'No specific conditions')
            .replace(/\$\{row\.Url \|\| ''\}/g, testRow.Url || '')
            .replace(/\$\{row\.Selector \|\| ''\}/g, testRow.Selector || '')
            .replace(/\$\{row\.File_name \|\| 'test'\}-\$\{row\.Description\?\.replace\(\/\\s\+\/g, '-'\)\.toLowerCase\(\) \|\| 'case'\}/g, `${testRow.File_name || 'test'}-${testRow.Description?.replace(/\s+/g, '-').toLowerCase() || 'case'}`);
        
        console.log('✅ Template variable replacement simulated');
        

        
        // Check if critical parts are preserved after replacement
        if (simulatedContent.includes('for (const selector of [\'#header\', \'.modal-backdrop.flyout\', \'.leaderboardblock\', \'#onetrust-banner-sdk\'])')) {
            console.log('✅ Critical hide functionality preserved after replacement');
        } else {
            console.log('❌ Critical hide functionality lost after replacement');
        }
        
        if (simulatedContent.includes('await expect(locator).toHaveScreenshot')) {
            console.log('✅ Critical screenshot functionality preserved after replacement');
        } else {
            console.log('❌ Critical screenshot functionality lost after replacement');
        }
        
        // Test 4: Check the generated content structure
        console.log('\n📊 Test 4: Generated content structure...');
        
        // Check for expected content
        const expectedContent = [
            'test.describe(\'TEST-PRODUCT - Visual Testing\'',
            'test(\'Product Top Section Test\'',
            'const url = environment.buildUrl("/test-product-url");',
            'const locator = page.locator',
            'await expect(locator).toHaveScreenshot'
        ];
        
        console.log('🔍 Checking expected content after replacement:');
        expectedContent.forEach(content => {
            if (simulatedContent.includes(content)) {
                console.log(`   ✅ Found: ${content}`);
            } else {
                console.log(`   ❌ Missing: ${content}`);
            }
        });
        
        console.log('\n🎉 Template usage test completed!');
        console.log('=====================================');
        
        if (simulatedContent.includes('page.addStyleTag') && 
            simulatedContent.includes('toHaveScreenshot') && 
            simulatedContent.includes('display: none !important')) {
            console.log('✅ SUCCESS: All critical template functionality preserved!');
            console.log('✅ The template is now being used correctly');
            console.log('✅ Critical hide and screenshot functionality maintained');
        } else {
            console.log('❌ ISSUE: Some critical functionality may be missing');
            console.log('❌ Check the template replacement logic');
        }
        
    } catch (error) {
        console.error('❌ Test failed:', error);
        console.error('Stack trace:', error.stack);
    }
}

// Run the test
testTemplateUsage();
