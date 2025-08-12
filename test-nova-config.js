#!/usr/bin/env node

/**
 * Test script to verify Nova MCP configuration
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🧪 Testing Nova MCP Configuration...');
console.log('=====================================');

// Check project-specific configuration
const projectConfigPath = path.join(__dirname, '.cursor', 'settings.json');
console.log(`\n📁 Project Configuration: ${projectConfigPath}`);

if (fs.existsSync(projectConfigPath)) {
    try {
        const config = JSON.parse(fs.readFileSync(projectConfigPath, 'utf8'));
        console.log('✅ Project configuration file exists');
        
        if (config.mcpServers && config.mcpServers.nova) {
            console.log('✅ Nova MCP server configuration found');
            console.log('   Command:', config.mcpServers.nova.command);
            console.log('   Args:', config.mcpServers.nova.args.join(' '));
            console.log('   Environment variables:', Object.keys(config.mcpServers.nova.env).length);
        } else {
            console.log('❌ Nova MCP server configuration missing');
            console.log('   Current config:', JSON.stringify(config, null, 2));
        }
    } catch (error) {
        console.log('❌ Error reading project configuration:', error.message);
    }
} else {
    console.log('❌ Project configuration file not found');
}

// Check global configuration (Windows)
const globalConfigPath = path.join(process.env.APPDATA || '', 'Cursor', 'User', 'settings.json');
console.log(`\n🌍 Global Configuration: ${globalConfigPath}`);

if (fs.existsSync(globalConfigPath)) {
    try {
        const config = JSON.parse(fs.readFileSync(globalConfigPath, 'utf8'));
        console.log('✅ Global configuration file exists');
        
        if (config.mcpServers && config.mcpServers.nova) {
            console.log('✅ Nova MCP server configuration found in global settings');
        } else {
            console.log('⚠️  Nova MCP server configuration not found in global settings');
        }
    } catch (error) {
        console.log('❌ Error reading global configuration:', error.message);
    }
} else {
    console.log('⚠️  Global configuration file not found');
}

// Check if Nova is installed
console.log('\n📦 Nova Installation Check:');
try {
    const { execSync } = await import('child_process');
    const result = execSync('npx @meta-boltz/nova --version', { encoding: 'utf8', stdio: 'pipe' });
    console.log('✅ Nova is available via npx');
    console.log('   Version:', result.trim());
} catch (error) {
    console.log('❌ Nova is not available via npx');
    console.log('   Error:', error.message);
}

// Check local build
const localBuildPath = path.join(__dirname, 'dist', 'index.js');
console.log(`\n🔨 Local Build Check: ${localBuildPath}`);

if (fs.existsSync(localBuildPath)) {
    console.log('✅ Local build exists');
    
    // Check if it's executable
    try {
        const { execSync } = await import('child_process');
        execSync(`node "${localBuildPath}" --help`, { encoding: 'utf8', stdio: 'pipe' });
        console.log('✅ Local build is executable');
    } catch (error) {
        console.log('⚠️  Local build exists but may have issues');
    }
} else {
    console.log('❌ Local build not found');
    console.log('   Run: npm run build');
}

console.log('\n📋 Configuration Summary:');
console.log('==========================');

if (fs.existsSync(projectConfigPath)) {
    const config = JSON.parse(fs.readFileSync(projectConfigPath, 'utf8'));
    if (config.mcpServers && config.mcpServers.nova) {
        console.log('✅ Project configuration: READY');
        console.log('✅ Nova MCP server: CONFIGURED');
        console.log('✅ Next step: Restart Cursor and try /nova');
    } else {
        console.log('❌ Project configuration: INCOMPLETE');
        console.log('   Missing Nova MCP server configuration');
        console.log('   Run: ./setup-nova-mcp.sh or setup-nova-mcp.bat');
    }
} else {
    console.log('❌ Project configuration: MISSING');
    console.log('   Run: ./setup-nova-mcp.sh or setup-nova-mcp.bat');
}

console.log('\n🎯 Troubleshooting:');
console.log('===================');
console.log('1. If /nova command doesn\'t work:');
console.log('   - Restart Cursor after configuration changes');
console.log('   - Check MCP status in Cursor\'s status bar');
console.log('   - Verify configuration file syntax');
console.log('');
console.log('2. Alternative: Use explicit MCP calls:');
console.log('   - mcp_nova_nova_create_task()');
console.log('   - mcp_nova_nova_continue_planning()');
console.log('   - mcp_nova_nova_continue_tasks()');
console.log('');
console.log('3. For detailed help:');
console.log('   - See docs/NOVA-COMMAND-ACTIVATION-FIX.md');
console.log('   - Check README.md setup section');
