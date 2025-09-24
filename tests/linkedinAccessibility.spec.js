const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const axe = require('axe-core');

const REPORTS_DIR = path.join(__dirname, '..', 'reports');
const URL = 'https://www.naukri.com/';

// Create reports directory if it doesn't exist
if (!fs.existsSync(REPORTS_DIR)) {
    fs.mkdirSync(REPORTS_DIR, { recursive: true });
}

// Function to inject axe-core into the page
async function injectAxe(page) {
    await page.evaluate(() => {
        if (!window.axe) {
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/axe-core/4.7.0/axe.min.js';
            document.head.appendChild(script);
        }
    });
    
    // Wait for axe to be available
    await page.waitForFunction(() => window.axe);
}

// Generate HTML report from results
function generateHtmlReport(results) {
    const violations = results.violations;
    let html = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Accessibility Audit Report</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                .violation { margin: 20px 0; padding: 15px; border: 1px solid #ddd; }
                .critical { border-left: 5px solid #ff0000; }
                .serious { border-left: 5px solid #ff9900; }
                .moderate { border-left: 5px solid #ffcc00; }
                .minor { border-left: 5px solid #ffff00; }
                .summary { background: #f5f5f5; padding: 15px; margin-bottom: 20px; }
            </style>
        </head>
        <body>
            <h1>Accessibility Audit Report</h1>
            <div class="summary">
                <h2>Summary</h2>
                <p>URL: ${results.url}</p>
                <p>Total Rules Checked: ${results.passes.length + violations.length}</p>
                <p>Passes: ${results.passes.length}</p>
                <p>Violations: ${violations.length}</p>
            </div>
            <h2>Violations</h2>`;

    violations.forEach(violation => {
        html += `
            <div class="violation ${violation.impact}">
                <h3>${violation.help}</h3>
                <p><strong>Impact:</strong> ${violation.impact}</p>
                <p><strong>Rule ID:</strong> ${violation.id}</p>
                <p><strong>Description:</strong> ${violation.description}</p>
                <p><strong>Help URL:</strong> <a href="${violation.helpUrl}" target="_blank">${violation.helpUrl}</a></p>
                <p><strong>Affected Elements:</strong></p>
                <ul>
                    ${violation.nodes.map(node => `
                        <li>
                            <p>Element: ${node.html}</p>
                            <p>Suggested Fix: ${node.failureSummary}</p>
                        </li>
                    `).join('')}
                </ul>
            </div>`;
    });

    html += `
        </body>
        </html>`;
    
    return html;
}

// Generate CSV report from results
function generateCsvReport(results) {
    const headers = ['Rule ID', 'Impact', 'Description', 'Elements', 'Suggested Fix'];
    const rows = [headers];

    results.violations.forEach(violation => {
        violation.nodes.forEach(node => {
            rows.push([
                violation.id,
                violation.impact,
                violation.description,
                node.html,
                node.failureSummary
            ]);
        });
    });

    return rows.map(row => row.map(cell => `"${cell.replace(/"/g, '""')}"`).join(',')).join('\n');
}

// Print summary to console
function printSummary(results) {
    const violations = results.violations;
    const impactCounts = violations.reduce((acc, v) => {
        acc[v.impact] = (acc[v.impact] || 0) + 1;
        return acc;
    }, {});

    console.log('\n=== Accessibility Audit Summary ===');
    console.log(`URL: ${results.url}`);
    console.log(`Total Violations: ${violations.length}`);
    console.log(`Total Passes: ${results.passes.length}`);
    console.log(`Total Checks: ${results.passes.length + violations.length}`);

    console.log('\nViolations by Severity:');
    const impactOrder = ['critical', 'serious', 'moderate', 'minor'];
    impactOrder.forEach(impact => {
        if (impactCounts[impact]) {
            console.log(`${impact}: ${impactCounts[impact]}`);
        }
    });

    if (violations.length > 0) {
        console.log('\nTop Critical Issues:');
        violations
            .filter(v => v.impact === 'critical' || v.impact === 'serious')
            .slice(0, 3)
            .forEach((v, i) => {
                console.log(`${i + 1}. ${v.help}`);
                console.log(`   Impact: ${v.impact}`);
                console.log(`   Description: ${v.description}`);
                console.log(`   Occurrences: ${v.nodes.length}`);
            });
    } else {
        console.log('\nNo accessibility violations found!');
    }
}

// Main test function
async function runAccessibilityTest() {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();

    try {
        console.log('Navigating to', URL);
        await page.goto(URL);
        
        // Wait for critical elements to load
        await page.waitForLoadState('domcontentloaded');
        await page.waitForSelector('body', { state: 'visible' });

        console.log('Injecting axe-core...');
        await injectAxe(page);

        // Wait for dynamic content but with a reasonable timeout
        await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {
            console.log('Warning: Network did not become fully idle, proceeding with test...');
        });

        console.log('Running accessibility audit...');
        const results = await page.evaluate(() => {
            return new Promise(resolve => {
                axe.run(document, {
                    resultTypes: ['violations', 'passes'],
                    runOnly: {
                        type: 'tag',
                        values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']
                    }
                }, (err, results) => {
                    if (err) throw err;
                    resolve(results);
                });
            });
        });

        // Add URL to results for reporting
        results.url = URL;

        // Generate and save reports
        const htmlReport = generateHtmlReport(results);
        const csvReport = generateCsvReport(results);
        const jsonReport = JSON.stringify(results, null, 2);

        fs.writeFileSync(path.join(REPORTS_DIR, 'accessibility_report.html'), htmlReport);
        fs.writeFileSync(path.join(REPORTS_DIR, 'accessibility_report.csv'), csvReport);
        fs.writeFileSync(path.join(REPORTS_DIR, 'accessibility_report.json'), jsonReport);

        // Print summary
        printSummary(results);

        return results;

    } catch (error) {
        console.error('Error during accessibility testing:', error);
        throw error;
    } finally {
        await browser.close();
    }
}

// Run the test
if (require.main === module) {
    runAccessibilityTest().catch(err => {
        console.error('Test failed:', err);
        process.exit(1);
    });
}