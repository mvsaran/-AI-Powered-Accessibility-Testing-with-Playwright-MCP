const { test } = require('@playwright/test');
const axe = require('axe-core');

test('Naukri.com Accessibility Test', async ({ page }) => {
  // Navigate to Naukri.com
  await page.goto('https://www.naukri.com/');
  
  // Wait for page load
  await page.waitForLoadState('networkidle');

  // Inject axe-core from CDN
  await page.addScriptTag({
    url: 'https://cdnjs.cloudflare.com/ajax/libs/axe-core/4.7.2/axe.min.js'
  });

  // Run axe
  const results = await page.evaluate(async () => {
    return await axe.run(document, {
      runOnly: {
        type: 'tag',
        values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']
      }
    });
  });

  // Log results
  console.log('\nAccessibility Violations:');
  console.log('========================');
  
  if (results.violations.length === 0) {
    console.log('No accessibility violations found!');
  } else {
    results.violations.forEach((violation, index) => {
      console.log(`\n${index + 1}. ${violation.help}`);
      console.log(`Impact: ${violation.impact}`);
      console.log(`Tags: ${violation.tags.join(', ')}`);
      console.log(`Description: ${violation.description}`);
      
      violation.nodes.forEach((node, nodeIndex) => {
        console.log(`\nViolation ${index + 1}.${nodeIndex + 1}:`);
        console.log(`Element: ${node.html}`);
        console.log(`Fix suggestions: ${node.failureSummary}`);
      });
    });
  }

  // Log summary
  console.log('\nSummary:');
  console.log('========');
  console.log(`Total violations: ${results.violations.length}`);
  console.log(`Impact breakdown:`);
  const impactCounts = results.violations.reduce((acc, v) => {
    acc[v.impact] = (acc[v.impact] || 0) + 1;
    return acc;
  }, {});
  Object.entries(impactCounts).forEach(([impact, count]) => {
    console.log(`- ${impact}: ${count}`);
  });
});