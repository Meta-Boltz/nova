# 🎯 Nova MCP - UI Test Generation Guide

## Overview

Nova MCP now includes a powerful **UI Test Generation** feature that can automatically create Playwright test scripts based on CSV data and a template file. This feature is perfect for teams that need to generate multiple visual/UI tests quickly and consistently.

## 🚀 How It Works

### 1. **Command Trigger**
Users can trigger the UI test generation with any of these commands:
```bash
/nova generate ui test scripts based on ui-test-data.csv
/nova generate visual tests from csv data
/nova generate ui tests
```

### 2. **Data Processing**
- **CSV Parsing**: Automatically parses CSV files with test scenario data
- **Template Processing**: Uses a template file to generate consistent test structure
- **Placeholder Replacement**: Replaces template variables with actual data

### 3. **Test Generation**
- Creates individual test files for each CSV row
- Maintains consistent structure across all tests
- Generates proper Playwright test syntax

## 📋 Required Files

### CSV Data File (`ui-test-data.csv`)
Must contain these columns:
```csv
File_name,Url,Description,Selector,Conditions
pdp,https://example.com/product,Product Section,div[data-component],"Hide header, body padding=0"
```

**Column Descriptions:**
- **File_name**: Identifier for the test file (e.g., "pdp", "homepage")
- **Url**: Target URL for the test
- **Description**: Human-readable test description
- **Selector**: CSS selector for the element to test
- **Conditions**: Special conditions or setup requirements

### Template File (`ui-test.template.txt`)
Contains the test structure with placeholders:
```typescript
import test, { expect } from "playwright/test";
import { environment } from "../../config/environment";

test.describe('{{file_name}} - Visual Testing', () => {
	test('{{description}}', async ({ page }) => {
		/**
		 * Conditions part:
		 * {{conditions}}
		 */
		const url = "{{url}}";
		const currentEnv = environment.getCurrentEnv();

		await page.goto(url);

		// Apply conditions here
		// {{conditions}}

		/**
		 * Test part:
		 * 1. Take a screenshot of the specified section
		 */
		const locator = page.locator("{{selector}}");

		await expect(locator).toHaveScreenshot(`{{file_name}}-{{description}}-{{currentEnv}}.png`);
	});
});
```

**Available Placeholders:**
- `{{url}}` - Target URL from CSV
- `{{description}}` - Test description from CSV
- `{{selector}}` - CSS selector from CSV
- `{{conditions}}` - Test conditions from CSV
- `{{file_name}}` - File name from CSV

## 🔧 Usage Examples

### Example 1: Basic UI Test Generation
```bash
/nova generate ui test scripts based on ui-test-data.csv
```

**Response:**
```
🚀 Nova MCP - UI Test Generation

I can help you generate UI/visual test scripts based on CSV data and a template!

📋 What I Need:
1. CSV Data File - Your ui-test-data.csv with test scenarios
2. Template File - Your ui-test.template.txt with the test structure
3. Project Path - Where to generate the tests

🔧 How to Use:
1. Prepare your CSV data with columns: File_name, Url, Description, Selector, Conditions
2. Have your template ready with placeholders like {{url}}, {{description}}, {{selector}}
3. Run the command: /nova generate ui test scripts based on ui-test-data.csv
```

### Example 2: Visual Test Generation
```bash
/nova generate visual tests from csv data
```

### Example 3: Test Script Generation
```bash
/nova generate ui tests
```

## 📊 Generated Output

### Test File Structure
```
tests/ui/
├── pdp-Product-Top-Section.spec.ts
├── pdp-Product-Top-Section-Selected-Variant.spec.ts
└── homepage-Hero-Section.spec.ts
```

### Generated Test Content
Each generated test file will contain:
- ✅ **Proper Playwright imports** - `import test, { expect } from "playwright/test"`
- ✅ **Environment configuration** - `import { environment } from "../../config/environment"`
- ✅ **Test description from CSV** - Dynamic test names based on CSV data
- ✅ **URL navigation** - `await page.goto(url)` with CSV URL
- ✅ **Element selection using CSV selector** - `page.locator(selector)` with CSV selector
- ✅ **Screenshot capture** - `await expect(locator).toHaveScreenshot()`
- ✅ **Environment-specific naming** - Dynamic file naming with environment
- ✅ **Conditions handling** - Automatic conversion of CSV conditions to executable code

## 🎯 Use Cases

### 1. **E-commerce Testing**
- Product page visual tests
- Shopping cart UI validation
- Checkout flow testing

### 2. **Marketing Pages**
- Landing page visual regression
- Campaign page testing
- Form validation testing

### 3. **Application UI**
- Dashboard component testing
- Navigation menu testing
- Modal and popup testing

### 4. **Responsive Design**
- Mobile vs desktop testing
- Cross-browser validation
- Device-specific UI testing

## 🔍 Technical Details

### CSV Parsing
- Automatic header detection
- Flexible column ordering
- Error handling for malformed data
- Support for quoted values

### Template Processing
- Placeholder replacement
- TypeScript syntax preservation
- Consistent formatting
- Error handling for missing placeholders

### File Generation
- ✅ **Automatic directory creation** - Creates `tests/ui` folder if it doesn't exist
- ✅ **Proper file naming** - Based on CSV File_name and Description
- ✅ **TypeScript file extension** - `.spec.ts` files for Playwright
- ✅ **Playwright-compatible syntax** - Ready to run immediately
- ✅ **Smart folder management** - Uses fs-extra for reliable directory creation

## 🚨 Error Handling

### Common Issues
1. **Missing CSV file**: Clear error message with file requirements
2. **Invalid CSV format**: Helpful parsing error details
3. **Missing template**: Guidance on template structure
4. **Permission errors**: File system access troubleshooting

### Error Messages
```
❌ Nova MCP Error

Error generating UI tests: [specific error]

Please check your CSV data format and template file.
```

## 🔧 Integration with Nova MCP

### Tool Registration
The UI test generation is registered as a Nova MCP tool:
```typescript
{
    name: 'nova_generate_ui_tests',
    description: 'Generate UI/visual test scripts based on CSV data and template',
    inputSchema: {
        type: 'object',
        properties: {
            csvData: { type: 'string' },
            template: { type: 'string' },
            projectPath: { type: 'string' }
        },
        required: ['csvData', 'template', 'projectPath']
    }
}
```

### Command Detection
Automatically detects UI test generation commands:
```typescript
if (lowerCommand.includes('generate') && 
    (lowerCommand.includes('ui') || lowerCommand.includes('visual') || 
     lowerCommand.includes('test'))) {
    return 'ui_test';
}
```

## 📈 Benefits

### 1. **Time Savings**
- Generate multiple tests from single CSV
- Consistent test structure
- No manual copy-pasting

### 2. **Quality Assurance**
- Standardized test format
- Consistent naming conventions
- Reduced human error

### 3. **Maintainability**
- Centralized test structure
- Easy template updates
- Bulk test modifications

### 4. **Team Collaboration**
- Shared CSV data format
- Consistent test templates
- Standardized workflows

## 🔮 Future Enhancements

### Planned Features
1. **Multiple Template Support**: Choose from different test types
2. **Advanced Placeholders**: Dynamic content generation
3. **Test Dependencies**: Automatic test ordering
4. **Custom Assertions**: Flexible validation rules
5. **Report Generation**: Test execution summaries

### Integration Possibilities
1. **CI/CD Integration**: Automatic test generation in pipelines
2. **Test Data Management**: Centralized CSV repositories
3. **Template Libraries**: Community-shared templates
4. **Visual Regression**: Automated screenshot comparison

## 📚 Related Documentation

- [Nova MCP Setup Guide](CURSOR-MCP-SETUP.md)
- [Troubleshooting Guide](TROUBLESHOOTING-GUIDE.md)
- [Cursor Integration](CURSOR-GUIDED-GUIDE.md)
- [Windows Installation](WINDOWS-INSTALLATION.md)

## 🆘 Getting Help

### Support Channels
1. **GitHub Issues**: Report bugs and request features
2. **Documentation**: Check this guide and related docs
3. **Community**: Join Nova MCP discussions
4. **Examples**: Review sample CSV and template files

### Common Questions
- **Q**: Can I use different CSV formats?
- **A**: Yes, as long as you have the required columns

- **Q**: What if my template has different placeholders?
- **A**: You can customize the placeholder replacement logic

- **Q**: Can I generate tests for different frameworks?
- **A**: Yes, by modifying the template file

---

**🎉 Ready to generate UI tests?** Start with `/nova generate ui test scripts based on ui-test-data.csv` and let Nova MCP handle the rest!
