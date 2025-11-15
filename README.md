// README.md
# Employee Management App - Playwright Automation Framework

A comprehensive end-to-end test automation framework built with **Playwright** for testing the Execute Automation Employee Management Application.

## Project Overview

This framework provides automated testing for the following scenarios:
- User login and authentication
- Navigating to Employee List
- Creating new employees
- Verifying employee details
- Complete user workflow testing

## Framework Structure

```
employee-app-automation/
├── pages/
│   ├── BasePage.js                 # Base class for all page objects
│   ├── LoginPage.js                # Login page object
│   ├── EmployeeListPage.js         # Employee list page object
│   └── EmployeeCreatePage.js       # Employee creation page object
├── tests/
│   ├── employee.spec.js            # Main test specifications
│   └── runner.js                   # Test runner utility
├── utils/
│   └── testData.js                 # Test data and constants
├── playwright.config.js            # Playwright configuration
├── package.json                    # Project dependencies
└── README.md                       # This file
```

## Prerequisites

- Node.js (v16 or higher)
- npm (v7 or higher)

## Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd employee-app-automation
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

## Configuration

### Base URL
The base URL is configured in `playwright.config.js`:
```javascript
use: {
  baseURL: 'http://eaapp.somee.com',
  ...
}
```

### Test Data
Update test credentials in `utils/testData.js`:
```javascript
export const loginCredentials = {
  username: 'admin',
  password: 'password',
};
```

## Running Tests

### Run all tests in headless mode
```bash
npm test
```

### Run tests with visible browser
```bash
npm run test:headed
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run tests in UI mode (Interactive)
```bash
npm run test:ui
```

### View test report
```bash
npm run test:report
```

### Run specific test file
```bash
npx playwright test tests/employee.spec.js
```

## Test Scenarios

### 1. Login Test
- Verifies successful login with valid credentials
- Validates redirect to home page after login

### 2. Employee List Navigation
- Tests navigation to Employee List
- Verifies table is displayed

### 3. Create New Button
- Tests clicking the "Create New" button
- Validates navigation to create page

### 4. Create Employee
- Tests creating an employee with valid details
- Verifies employee appears in the list

### 5. Complete Workflow
- End-to-end test covering:
  - Login
  - Navigate to Employee List
  - Create New Employee
  - Verify employee in list

### 6. Employee Details Verification
- Validates all employee details are correctly displayed

## Page Object Model

### BasePage
Base class providing common methods:
- `goto()` - Navigate to URL
- `click()` - Click element
- `fill()` - Enter text
- `selectOption()` - Select dropdown value
- `getText()` - Get text content
- `isVisible()` - Check visibility
- `waitForNavigation()` - Wait for page load

### LoginPage
- `login()` - Perform login action
- `navigateToLoginPage()` - Navigate to login URL

### EmployeeListPage
- `navigateToEmployeeList()` - Click Employee List link
- `clickCreateNewButton()` - Click Create New button
- `searchEmployee()` - Search for employee
- `isTableVisible()` - Verify table is visible
- `getEmployeeCount()` - Get total employee count

### EmployeeCreatePage
- `fillEmployeeDetails()` - Fill employee form
- `createEmployee()` - Create new employee
- `isCreatePageDisplayed()` - Verify page is displayed
- `getPageTitle()` - Get page title

## Test Data

Located in `utils/testData.js`:
```javascript
export const loginCredentials = {
  username: 'admin',
  password: 'password',
};

export const employeeTestData = {
  name: 'Robert Wilson',
  salary: '95000',
  durationWorked: '7',
  grade: '3',        // Senior
  email: 'robert.wilson@company.com',
};
```

## Playwright Configuration

Key settings in `playwright.config.js`:
- **testDir**: ./tests
- **testMatch**: **/*.spec.js
- **browsers**: Chromium, Firefox, WebKit
- **reporter**: HTML reports
- **screenshot**: Captured on failure
- **trace**: On first retry

## Test Execution Flow

```
┌─────────────────┐
│   Start Tests   │
└────────┬────────┘
         │
         ▼
┌─────────────────────────┐
│  Initialize Test Setup  │
└────────┬────────────────┘
         │
         ▼
┌──────────────────────┐
│   Navigate to Login  │
└────────┬─────────────┘
         │
         ▼
┌──────────────────────┐
│   Enter Credentials  │
└────────┬─────────────┘
         │
         ▼
┌──────────────────────┐
│   Click Login Button │
└────────┬─────────────┘
         │
         ▼
┌──────────────────────────────┐
│   Navigate to Employee List  │
└────────┬─────────────────────┘
         │
         ▼
┌──────────────────────────────┐
│    Click Create New Button   │
└────────┬─────────────────────┘
         │
         ▼
┌──────────────────────────────┐
│   Fill Employee Form Details │
└────────┬─────────────────────┘
         │
         ▼
┌──────────────────────────────┐
│    Click Create Button       │
└────────┬─────────────────────┘
         │
         ▼
┌──────────────────────────────┐
│   Verify Employee Created    │
└────────┬─────────────────────┘
         │
         ▼
┌─────────────────┐
│   Test Report   │
└─────────────────┘
```

## Assertions

The framework uses Playwright's built-in assertions:
- `expect(page).toHaveURL()` - Verify URL
- `expect(element).toBeVisible()` - Verify element visibility
- `expect(element).toHaveText()` - Verify text content
- `expect(locator).toBeTruthy()` - Verify truthy values

## Error Handling

- Tests automatically take screenshots on failure
- Traces are recorded on first retry
- Console logs are captured for debugging
- Detailed error messages are displayed in reports

## Debugging

### Debug mode with Inspector
```bash
npm run test:debug
```

### View detailed logs
```bash
DEBUG=pw:api npm test
```

### Pause execution
Use `await page.pause()` in test code

## Reports

HTML reports are generated automatically:
- Located in `./test-results` directory
- Include screenshots and videos
- Detailed test execution timeline

View reports:
```bash
npm run test:report
```

## Best Practices

1. **Keep tests isolated** - Each test should be independent
2. **Use Page Objects** - Centralize element selectors
3. **Meaningful assertions** - Clear test expectations
4. **Wait for elements** - Always wait for page loads
5. **Use test data** - Centralize test data in utils
6. **Descriptive names** - Clear test case names

## Troubleshooting

### Tests timing out
- Increase timeout in playwright.config.js
- Check network connectivity
- Verify application is accessible

### Selectors not found
- Run in debug mode to inspect elements
- Update selectors in page objects
- Use more specific selectors

### Browser issues
- Reinstall browsers: `npx playwright install`
- Clear browser cache
- Check system resources

## CI/CD Integration

To integrate with CI/CD:
1. Set `CI=true` environment variable
2. Tests run sequentially with retries
3. Reports are generated automatically

## Contributing

1. Update page objects for new pages
2. Add test data to utils/testData.js
3. Write tests following the existing pattern
4. Update documentation

## License

ISC

## Support

For Playwright documentation: https://playwright.dev
For application issues: Check application logs

## Author

QA Automation Team

---

**Last Updated**: November 15, 2025
