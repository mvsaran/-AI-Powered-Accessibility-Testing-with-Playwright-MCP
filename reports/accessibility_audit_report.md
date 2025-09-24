# Naukri.com Accessibility Audit Report

## Overview
This accessibility audit was performed on the Naukri.com homepage using axe-core, testing against WCAG 2.0 and WCAG 2.1 Level A and AA success criteria.

## Key Findings

### Critical Issues

1. Missing HTML Language Declaration
   - **Issue**: The HTML document lacks a `lang` attribute
   - **Impact**: Serious
   - **Description**: The page doesn't specify its primary language, which is crucial for:
     - Screen readers to use correct pronunciation
     - Translation tools to work properly
     - Browser language settings to function correctly
   - **WCAG Violation**: WCAG 3.1.1 Language of Page (Level A)
   - **Fix Required**: Add the appropriate language attribute to the HTML tag, e.g., `<html lang="en">` for English

## Recommendations

1. **Immediate Actions**:
   - Add the appropriate `lang` attribute to the HTML element to specify the primary language of the page
   - Example fix: `<html lang="en">` for English content

2. **Preventive Measures**:
   - Implement accessibility checks in the development pipeline
   - Add automated testing as part of the CI/CD process
   - Conduct regular accessibility audits

## Next Steps

1. Fix the identified language declaration issue
2. Conduct a more comprehensive audit including:
   - Manual testing with screen readers
   - Keyboard navigation testing
   - Color contrast analysis
   - Focus management assessment

## Resources

1. [WCAG 2.1 Understanding Language of Page](https://www.w3.org/WAI/WCAG21/Understanding/language-of-page.html)
2. [HTML Language Attribute Best Practices](https://www.w3.org/International/questions/qa-html-language-declarations)
3. [axe-core Documentation](https://github.com/dequelabs/axe-core/blob/develop/doc/API.md)

## Test Environment
- Testing Tool: axe-core v4.7.2
- Testing Framework: Playwright
- Date: September 24, 2023