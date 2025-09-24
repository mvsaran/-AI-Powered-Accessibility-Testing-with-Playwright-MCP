# 🤖 AI-Powered Accessibility Testing with Playwright MCP

## 🎯 Project Creation Prompt
```plaintext
You are connected to the Playwright MCP server and can generate and execute code.
I want you to do the following:

Generate a Playwright test script in JavaScript that:
1. Launches a Chromium browser
2. Navigates to https://www.naukri.com/
3. Injects the axe-core library into the page
4. Runs a full WCAG 2.1 accessibility audit
5. Collects results (ruleId, impact, description, selectors, suggested fixes)
6. Prints a summary in console (total checks, passes, violations by severity)
7. Saves three output files:
   - AccessibilityReport.html (detailed HTML report)
   - AccessibilityReport.csv (tabular results)
   - AccessibilityReport.json (raw axe-core results)
8. Execute this test automatically using the MCP Playwright runner

Requirements for output:
- Full Playwright+axe-core code for verification and reuse
- Generated reports (HTML, CSV, JSON)
- Summary showing:
  - Total checks run
  - Number of passes
  - Number of violations by severity
  - Top 3 critical issues
```

## 📚 Getting Started

### 🔧 Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)
- Playwright MCP server running
- Chrome/Chromium browser

### 💻 Installation
```bash
# Clone the repository
git clone https://github.com/mvsaran/AI-Powered-Accessibility-Testing-with-Playwright-MCP.git

# Navigate to project directory
cd AI-Powered-Accessibility-Testing-with-Playwright-MCP

# Install dependencies
npm install
```

### 🚀 Running the Tests
```bash
# Run the accessibility test for Naukri.com
node tests/naukri_accessibility.spec.js

# Run the accessibility test for LinkedIn
node tests/linkedinAccessibility.spec.js
```

## 📊 Understanding the Reports

### 1. HTML Report (`reports/accessibility_report.html`)
- 🎨 Visual representation of all accessibility issues
- 📝 Detailed explanations and suggested fixes
- 🔍 Interactive elements to inspect violations
- 📱 Responsive design for easy viewing

### 2. CSV Report (`reports/accessibility_report.csv`)
- 📈 Tabular format for data analysis
- 📋 Fields include:
  - Rule ID
  - Impact Level
  - Element Selector
  - Issue Description
  - Suggested Fix
  - WCAG Criteria

### 3. JSON Report (`reports/accessibility_report.json`)
- 🔄 Raw axe-core results
- 🔗 Complete violation details
- 🛠️ Programmatic access to results
- 📊 Perfect for custom analysis tools

### 4. Console Output
```plaintext
=== Accessibility Audit Summary ===
✅ Total Checks: 123
✅ Passes: 89
❌ Violations by Severity:
   - Critical: 5
   - Serious: 8
   - Moderate: 12
   - Minor: 9

🚨 Top Critical Issues:
1. Missing ARIA labels on interactive elements
2. Insufficient color contrast ratio
3. Keyboard navigation issues
```

## 🌟 Overview
This project demonstrates an innovative approach to accessibility testing by leveraging Playwright's Model Context Protocol (MCP) capabilities. The framework combines the power of Playwright MCP - a protocol designed for AI-driven browser automation - with axe-core's accessibility testing features. This integration enables natural language-driven, codeless automation for comprehensive web accessibility testing.

### 🚀 Playwright MCP Advantages
- 🤖 **AI-Powered Browser Control**: Playwright MCP understands natural language commands and translates them into precise browser actions
- 🎯 **Smart Element Selection**: MCP's advanced element targeting system understands semantic meaning and context
- 🔄 **Self-Healing Tests**: Automatically adapts to UI changes using AI-powered element detection
- 🧠 **Context-Aware Automation**: Understands page structure and element relationships for more reliable testing

### 🏗️ Framework Components
1. 🎭 **Playwright MCP**: Core automation engine that enables AI-driven browser control
2. 🎯 **axe-core**: Industry-standard accessibility testing library
3. 🧠 **AI Language Model**: Processes natural language commands and generates test scenarios
4. ⚙️ **MCP Server**: Orchestrates test execution and manages browser automation

This combination creates a powerful, user-friendly framework for automated accessibility testing that requires no coding knowledge and provides comprehensive WCAG compliance verification.

## 🤖 AI and MCP Integration
### 🗣️ Natural Language Control
- Use conversational prompts to initiate and control tests
- AI interprets test requirements and generates appropriate test scenarios
- Dynamic adaptation to different website structures

### 🌟 MCP Server Capabilities
- 🔄 **Codeless Automation**: Execute complex testing workflows without writing code
- 🎯 **Smart Element Detection**: AI-powered identification of accessibility elements
- 🧠 **Context-Aware Testing**: Adapts tests based on page content and structure
- 📊 **Intelligent Reporting**: AI-enhanced analysis of accessibility violations

### Prompt-Based Testing
Example prompts:
```plain
"Test the accessibility of the login form"
"Check WCAG compliance for the navigation menu"
"Analyze color contrast on the homepage"
"Verify screen reader compatibility"
```

### AI-Driven Analysis
- Automatic prioritization of accessibility issues
- Smart grouping of related violations
- Context-aware fix suggestions
- Pattern recognition for common accessibility problems

## ⭐ Features

### 1. 🔄 Automated Testing Infrastructure
- 🎭 Integration with Playwright for browser automation
- 🎯 axe-core integration for accessibility testing
- ✅ Support for WCAG 2.0 and 2.1 standards (Level A and AA)
- 🤖 Automated test execution through MCP server

### 2. 📊 Comprehensive Reporting
- 📈 Multi-format reporting system:
  - 📱 HTML reports with detailed violation information
  - 📑 CSV export for data analysis
  - 🔧 JSON format for programmatic access
  - 💻 Console summary output

### 3. ✅ Validation Checks
- 🌐 HTML language attribute verification
- ♿ ARIA compliance testing
- 🎨 Color contrast analysis
- ⌨️ Keyboard navigation testing
- 🔊 Screen reader compatibility

## Architecture and Workflow

## ⚡ Playwright MCP Features

### 🔮 Intelligent Browser Automation
- **Natural Language Commands**: Control the browser using plain English instructions
- **Smart Navigation**: Automatically handle dynamic page loads and state changes
- **Semantic Understanding**: Target elements based on their meaning and context
- **Resilient Selectors**: Self-healing element identification that adapts to UI changes

### 🛠️ MCP-Specific Capabilities
1. **Smart Element Location**
   ```javascript
   // Traditional Playwright
   await page.click('.complex-selector > div.button');
   
   // With Playwright MCP
   await mcp.interact("Click the Submit button");
   ```

2. **Context-Aware Actions**
   ```javascript
   // Traditional Playwright
   await page.fill('input[name="search"]', 'accessibility');
   
   // With Playwright MCP
   await mcp.interact("Type 'accessibility' in the search box");
   ```

3. **Complex Workflows**
   ```javascript
   // Traditional Playwright
   await page.click('.menu-toggle');
   await page.waitForSelector('.dropdown');
   await page.click('.dropdown-item');
   
   // With Playwright MCP
   await mcp.interact("Open the menu and select Settings");
   ```

### 🔄 System Components
```mermaid
graph TD
    A[User Prompt] --> B[AI Language Model]
    B --> C[Playwright MCP]
    C --> D[Browser Automation]
    D --> E[axe-core Testing]
    E --> F[AI Result Analysis]
    F --> G[Multi-format Reports]
```

### 🔄 Workflow
1. 👤 **User Input**
   - 💬 Natural language prompts describing test requirements
   - 🎯 Test scope definition
   - 🌐 Target URL specification

2. 🧠 **AI Processing**
   - 📝 Prompt interpretation
   - ⚡ Test scenario generation
   - 🔍 Context understanding
   - 🎯 Element identification strategy

3. ⚙️ **MCP Server Orchestration**
   - 🔄 Command translation
   - 🎭 Browser automation
   - ▶️ Test execution
   - 📥 Result collection

4. 🤖 **AI Analysis**
   - 🔍 Violation pattern recognition
   - ⚡ Priority determination
   - 💡 Fix suggestion generation
   - 📊 Impact assessment

## Project Structure
```
├── tests/
│   ├── linkedinAccessibility.spec.js   # LinkedIn accessibility test
│   └── naukri_accessibility.spec.js    # Naukri.com accessibility test
├── reports/
│   ├── accessibility_report.html       # HTML format report
│   ├── accessibility_report.csv        # CSV format report
│   ├── accessibility_report.json       # JSON format report
│   └── accessibility_audit_report.md   # Markdown audit report
└── package.json                        # Project dependencies
```

## Installation

1. Clone the repository:
\`\`\`bash
git clone [repository-url]
cd [project-directory]
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

## Usage

### Natural Language Commands
The framework accepts various types of natural language prompts:

1. **Basic Testing**
\`\`\`plain
"Test the accessibility of https://example.com"
"Run WCAG compliance check on the homepage"
\`\`\`

2. **Targeted Testing**
\`\`\`plain
"Check accessibility of the login form"
"Verify navigation menu accessibility"
"Test form submission workflow for accessibility"
\`\`\`

3. **Specific Criteria**
\`\`\`plain
"Analyze color contrast ratios on all pages"
"Check keyboard navigation compatibility"
"Verify screen reader announcements"
\`\`\`

4. **Custom Reports**
\`\`\`plain
"Generate accessibility report with focus on critical issues"
"Create a summary report of WCAG violations"
\`\`\`

### Running Tests
1. Using MCP Server:
\`\`\`bash
# The test will be executed based on natural language prompts
npx playwright test
\`\`\`

2. Running specific test:
\`\`\`bash
node tests/linkedinAccessibility.spec.js
\`\`\`

### AI-Enhanced Features
- **Smart Element Location**: AI automatically identifies and targets relevant elements
- **Context-Aware Testing**: Adapts tests based on page content and structure
- **Intelligent Reporting**: Provides prioritized, actionable insights
- **Pattern Recognition**: Identifies common accessibility patterns and issues

### Test Configuration
The framework supports various configuration options:

- Target URL configuration in test files
- Custom wait times for dynamic content
- Configurable WCAG compliance levels
- Multiple report format options

## Report Types

### 1. HTML Report
- Visual presentation of violations
- Severity-based color coding
- Detailed descriptions and fix suggestions
- Interactive elements for better navigation

### 2. CSV Report
- Tabular data format
- Easy import into analysis tools
- Fields include:
  - Rule ID
  - Impact level
  - Description
  - Affected elements
  - Suggested fixes

### 3. JSON Report
- Machine-readable format
- Complete test results
- Detailed violation information
- Raw axe-core output

## Key Components

### 1. Test Runner (`linkedinAccessibility.spec.js`)
- Manages test execution
- Handles browser automation
- Injects accessibility testing library
- Generates reports

### 2. Report Generator
- Creates multiple report formats
- Processes axe-core results
- Formats output for readability
- Generates actionable insights

### 3. MCP Integration
- Codeless automation support
- Browser interaction automation
- Test execution management
- Result collection and processing

## WCAG Compliance Testing

### Coverage Areas
1. Perceivable
   - Text alternatives
   - Time-based media
   - Adaptable content
   - Distinguishable content

2. Operable
   - Keyboard accessibility
   - Timing adjustments
   - Navigation
   - Input modalities

3. Understandable
   - Readable content
   - Predictable operation
   - Input assistance

4. Robust
   - Compatibility
   - Error prevention

## Best Practices

1. Test Execution
   - Run tests on multiple browser configurations
   - Test both desktop and mobile viewports
   - Validate dynamic content loading
   - Check for false positives

2. Report Analysis
   - Prioritize by impact level
   - Focus on critical and serious issues
   - Validate automated findings manually
   - Track issues over time

## Benefits of AI and MCP Integration

### 1. Enhanced Automation
- **Zero-Code Testing**: Execute complex tests without writing code
- **Natural Interaction**: Use conversational language to define test scenarios
- **Adaptive Testing**: AI automatically adjusts to website changes
- **Intelligent Retries**: Smart handling of dynamic elements and loading states

### 2. Improved Accuracy
- **Context Understanding**: AI comprehends page structure and purpose
- **Smart Element Detection**: More reliable than traditional selectors
- **Pattern Recognition**: Identifies complex accessibility patterns
- **Reduced False Positives**: AI filters out irrelevant violations

### 3. Efficient Testing
- **Automated Prioritization**: Focus on most critical issues first
- **Smart Test Generation**: AI creates comprehensive test scenarios
- **Parallel Processing**: Efficient handling of multiple test cases
- **Intelligent Reporting**: Actionable insights and clear recommendations

### 4. Better Maintainability
- **Self-Adapting Tests**: Reduces test maintenance overhead
- **Natural Language Updates**: Easy to modify test scenarios
- **Pattern Learning**: Improves over time with more usage
- **Documentation Generation**: AI-powered documentation updates

## Contributing
Contributions are welcome! Please read our contributing guidelines and submit pull requests for any enhancements.

## License
This project is licensed under the MIT License - see the LICENSE file for details.

## Author
Saran Kumar
