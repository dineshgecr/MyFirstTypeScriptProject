// SETUP_GUIDE.md
# Playwright Test Automation Framework - Setup Guide

## Quick Start

### Prerequisites
- Node.js v16+ and npm v7+ installed
- Git (optional)

### Step 1: Project Setup

```bash
# Navigate to project directory
cd employee-app-automation

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

### Step 2: Verify Installation

```bash
# Check if Playwright is installed
npx playwright --version

# Run a quick test
npm test
```

## Project Structure Explanation

```
employee-app-automation/
│
├── pages/                              # Page Object Model
│   ├── BasePage.js                    # Base page with common methods
│   ├── LoginPage.js                   # Login functionality
│   ├── EmployeeListPage.js            # Employee list operations
│   └── EmployeeCreatePage.js          # Employee creation form
│
├── tests/                              # Test Files
│   ├── employee.spec.js               # Main test suite (6 test cases)
│   ├── employee.advanced.spec.js      # Advanced test scenarios
│   └── runner.js                      # Test execution helper
│
├── utils/                              # Utilities & Data
│   └── testData.js                    # Test data and constants
│
├── playwright.config.js                # Playwright configuration
├── package.json                        # Project dependencies
├── README.md                          # Main documentation
├── SETUP_GUIDE.md                     # This file
└── .gitignore                         # Git ignore file
```

## Configuration Details

### playwright.config.js
- **Base URL**: http://eaapp.somee.com
- **Test Directory**: ./tests
- **Browsers**: Chromium, Firefox, WebKit
- **Report Type**: HTML

### package.json Scripts
```json
{
  "test": "playwright test",
  "test:headed": "playwright test --headed",
  "test:debug": "playwright test --debug",
  "test:ui": "playwright test --ui",
  "test:report": "playwright show-report"
}
```

## Page Object Model Architecture

### BasePage (Base Class)
Provides common functionality for all pages:
```javascript
class BasePage {
  goto(path)              // Navigate to URL path
  click(selector)         // Click element
  fill(selector, text)    // Enter text in field
  selectOption(selector, value)  // Select dropdown option
  getText(selector)       // Get element text
  isVisible(selector)     // Check if visible
  waitForNavigation()     // Wait for page load
}
```

### LoginPage
Inherits from BasePage:
```javascript
login(username, password)         // Login with credentials
navigateToLoginPage()             // Go to login page
```

### EmployeeListPage
Inherits from BasePage:
```javascript
navigateToEmployeeList()   // Navigate to list
clickCreateNewButton()     // Click create button
searchEmployee(name)       // Search for employee
isTableVisible()          // Verify table
getEmployeeCount()        // Get total employees
```

### EmployeeCreatePage
Inherits from BasePage:
```javascript
fillEmployeeDetails(data)      // Fill form fields
createEmployee(data)           // Create and submit
isCreatePageDisplayed()        // Verify page
getPageTitle()                 // Get page title
```

## Test Execution Methods

### Method 1: NPM Scripts
```bash
npm test                    # All tests, headless
npm run test:headed         # All tests, visible browser
npm run test:debug          # Debug mode
npm run test:ui             # Interactive UI mode
npm run test:report         # Show HTML report
```

### Method 2: Direct Playwright
```bash
npx playwright test                    # All tests
npx playwright test tests/employee.spec.js    # Specific file
npx playwright test -g "create"        # Tests matching pattern
```

### Method 3: Test Runner Script
```bash
node tests/runner.js --all             # All tests
node tests/runner.js --headed          # Headed mode
node tests/runner.js --debug           # Debug mode
node tests/runner.js --ui              # UI mode
```

## Test Scenarios

### Test Suite: employee.spec.js (6 tests)
1. ✓ User should be able to login successfully
2. ✓ User should be able to navigate to Employee List
3. ✓ User should be able to click Create New button
4. ✓ User should be able to create a new employee with valid details
5. ✓ Complete user workflow - Login, Navigate and Create Employee
6. ✓ Verify employee details after creation

### Test Suite: employee.advanced.spec.js (6 tests)
1. ✓ Create multiple employees in sequence
2. ✓ Verify employee with different grade levels
3. ✓ Verify employee list shows created employee
4. ✓ Session persistence - Stay logged in during operations
5. ✓ Create employee with maximum salary
6. ✓ Employee form validation - All fields required

## Test Data

Default test credentials in `utils/testData.js`:
```javascript
username: 'admin'
password: 'password'
```

Employee test data:
```javascript
name: 'Robert Wilson'
salary: '95000'
durationWorked: '7'
grade: '3' (Senior)
email: 'robert.wilson@company.com'
```

## Running Your First Test

### Step 1: Start the Application
Make sure http://eaapp.somee.com is accessible

### Step 2: Run a Single Test
```bash
npm run test:headed
```

This will:
1. Open browser
2. Navigate to login page
3. Enter credentials
4. Click login button
5. Navigate to employee list
6. Create an employee
7. Verify in list
8. Generate report

### Step 3: View Results
```bash
npm run test:report
```

Browser will open with HTML report showing:
- Passed/Failed tests
- Test duration
- Screenshots of failures
- Video recordings (optional)

## Troubleshooting

### Issue: "Playwright not found"
**Solution:**
```bash
npm install
npx playwright install
```

### Issue: "Cannot connect to browser"
**Solution:**
```bash
# Reinstall browsers
npx playwright install

# Check Node version (requires v16+)
node --version
```

### Issue: "Timeout waiting for login"
**Solution:**
1. Verify URL is accessible
2. Check internet connection
3. Increase timeout in playwright.config.js:
```javascript
use: {
  navigationTimeout: 30000,  // 30 seconds
  actionTimeout: 10000,      // 10 seconds
}
```

### Issue: "Selector not found"
**Solution:**
1. Run in debug mode: `npm run test:debug`
2. Inspect page elements
3. Update selector in page object
4. Use more specific selector

## Best Practices

### 1. Page Object Model
- Keep selectors in page classes
- Use meaningful method names
- Inherit common functionality from BasePage

### 2. Test Organization
- One test = One scenario
- Use beforeEach/afterEach hooks
- Arrange-Act-Assert pattern

### 3. Test Data
- Centralize in utils/testData.js
- Use realistic data
- Keep credentials secure

### 4. Assertions
- Assert after each logical step
- Use descriptive assertions
- Verify both happy and edge cases

### 5. Wait Strategies
- Always wait for page loads: `page.waitForLoadState()`
- Wait for specific elements: `page.waitForSelector()`
- Use implicit waits for stability

## Advanced Features

### Debug Mode
```bash
npm run test:debug
```
Features:
- Step through tests
- Inspect elements
- Evaluate expressions
- Modify test state

### UI Mode (Recommended)
```bash
npm run test:ui
```
Features:
- Watch tests run
- Filter tests
- Parallel/sequential execution
- Time travel debugging

### Headless vs Headed
```bash
# Headless (fast, CI/CD friendly)
npm test

# Headed (visible browser)
npm run test:headed
```

## CI/CD Integration

### GitHub Actions Example
```yaml
- name: Install dependencies
  run: npm install && npx playwright install

- name: Run tests
  run: npm test

- name: Upload report
  if: always()
  uses: actions/upload-artifact@v3
  with:
    name: playwright-report
    path: test-results/
```

## Performance Tips

1. **Run tests in parallel** (default)
   - Faster execution
   - More resource usage

2. **Use headless mode**
   - Faster than headed
   - Better for CI/CD

3. **Optimize waits**
   - Remove unnecessary waits
   - Use specific wait conditions

4. **Scale gradually**
   - Start with smoke tests
   - Add comprehensive tests
   - Run full suite periodically

## Security Notes

⚠️ **Important:**
- Never hardcode passwords in test files
- Use environment variables for credentials
- Keep credentials in .env file (added to .gitignore)
- Rotate test account credentials regularly

## Resources

- **Playwright Docs**: https://playwright.dev
- **Best Practices**: https://playwright.dev/docs/best-practices
- **Debugging**: https://playwright.dev/docs/debug
- **Trace Viewer**: https://playwright.dev/docs/trace-viewer

## Support

### Common Commands Reference
```bash
# Installation & Setup
npm install                          # Install dependencies
npx playwright install               # Install browsers

# Running Tests
npm test                            # Headless mode
npm run test:headed                 # Visible browser
npm run test:debug                  # Debug mode
npm run test:ui                     # Interactive UI

# Reports & Debugging
npm run test:report                 # View HTML report
npx playwright codegen              # Generate tests
npx playwright trace show            # View traces

# Specific Scenarios
npx playwright test employee.spec.js  # Single file
npx playwright test -g "login"       # Pattern match
```

## Next Steps

1. ✓ Understand the framework structure
2. ✓ Run the tests successfully
3. ✓ Review test scenarios
4. ✓ Add new tests as needed
5. ✓ Integrate with CI/CD pipeline
6. ✓ Expand test coverage

## Contact & Support

For issues or questions:
1. Check troubleshooting section
2. Review Playwright documentation
3. Check test output/reports
4. Enable debug mode for investigation

---

**Version**: 1.0.0
**Last Updated**: November 15, 2025
**Framework**: Playwright v1.40+
**Node.js**: v16 or higher
