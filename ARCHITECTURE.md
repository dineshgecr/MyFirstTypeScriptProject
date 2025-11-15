// ARCHITECTURE.md
# Framework Architecture & Design

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│         Playwright Test Automation Framework                │
└─────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│                    Test Execution Layer                       │
│  ┌──────────────────┐  ┌──────────────────┐  ┌────────────┐ │
│  │  employee.spec   │  │  employee.       │  │  runner.js │ │
│  │  .js (6 tests)   │  │  advanced.spec   │  │            │ │
│  │                  │  │  .js (6 tests)   │  │  Test Exec │ │
│  └──────────┬───────┘  └────────┬─────────┘  └────────────┘ │
└─────────────┼────────────────────┼────────────────────────────┘
              │                    │
              └────────────┬───────┘
                           │
┌──────────────────────────┼────────────────────────────────────┐
│              Page Object Model Layer                          │
│                           │                                   │
│  ┌────────────────────────▼──────────────────────┐           │
│  │            BasePage (Base Class)              │           │
│  ├────────────────────────────────────────────┤           │
│  │  Methods:                                    │           │
│  │  - goto(path)                               │           │
│  │  - click(selector)                          │           │
│  │  - fill(selector, text)                     │           │
│  │  - selectOption(selector, value)            │           │
│  │  - getText(selector)                        │           │
│  │  - isVisible(selector)                      │           │
│  │  - waitForNavigation()                      │           │
│  └────────────────────────────────────────────┘           │
│                           △                                   │
│                           │ Inherits                          │
│          ┌────────────────┼────────────────┐                │
│          │                │                │                │
│  ┌───────▼────────┐ ┌────▼──────┐ ┌──────▼──────┐          │
│  │  LoginPage     │ │EmployeeL  │ │EmployeeC   │          │
│  │                │ │istPage    │ │reatePage   │          │
│  ├────────────────┤ ├───────────┤ ├────────────┤          │
│  │ login()        │ │ navigate()│ │ fill()     │          │
│  │navigate()      │ │ click()   │ │ create()   │          │
│  │                │ │ search()  │ │ validate() │          │
│  │                │ │ count()   │ │            │          │
│  └────────────────┘ └───────────┘ └────────────┘          │
└──────────────────────────────────────────────────────────────┘
              │                    │
              └────────────┬───────┘
                           │
┌──────────────────────────┼────────────────────────────────────┐
│           Application Interface Layer                         │
│                           │                                   │
│         ┌─────────────────┴─────────────────┐               │
│         │                                   │               │
│    ┌────▼─────┐                     ┌──────▼──┐            │
│    │  Browser │                     │   Page  │            │
│    │(Chromium)│                     │ Objects │            │
│    │Firefox   │                     │         │            │
│    │WebKit    │                     └─────────┘            │
│    └────┬─────┘                                             │
└─────────┼──────────────────────────────────────────────────┘
          │
    ┌─────▼──────────────────────────┐
    │  Employee Management App        │
    │  http://eaapp.somee.com        │
    │                                │
    │  ┌─────────────┐               │
    │  │  Login Page │               │
    │  └─────────────┘               │
    │  ┌─────────────┐               │
    │  │ Employee    │               │
    │  │ List Page   │               │
    │  └─────────────┘               │
    │  ┌─────────────┐               │
    │  │  Create     │               │
    │  │  Employee   │               │
    │  │  Form       │               │
    │  └─────────────┘               │
    └────────────────────────────────┘
```

---

## Class Hierarchy Diagram

```
                    BasePage
                       △
                       │
           ┌───────────┼───────────┐
           │           │           │
      LoginPage   EmployeeListPage EmployeeCreatePage
           │           │           │
        Methods:   Methods:    Methods:
    - login()    - navigate() - fill()
    - goto()     - click()    - create()
                 - search()   - validate()
                 - count()
```

---

## Test Execution Flow

```
START
  │
  ├─→ Initialize Test Environment
  │     ├─ Create page objects
  │     └─ Setup test data
  │
  ├─→ Test Suite 1: employee.spec.js
  │     ├─ Test 1: Login
  │     ├─ Test 2: Navigate to List
  │     ├─ Test 3: Click Create New
  │     ├─ Test 4: Create Employee
  │     ├─ Test 5: Complete Workflow
  │     └─ Test 6: Verify Details
  │
  ├─→ Test Suite 2: employee.advanced.spec.js
  │     ├─ Test 1: Multiple Employees
  │     ├─ Test 2: Grade Levels
  │     ├─ Test 3: List Display
  │     ├─ Test 4: Session Persistence
  │     ├─ Test 5: Max Salary
  │     └─ Test 6: Form Validation
  │
  ├─→ Generate Reports
  │     ├─ HTML Report
  │     ├─ Screenshots
  │     └─ Traces
  │
  └─→ END

Total Tests: 12
Average Duration: 3-4 minutes (headless)
```

---

## Component Interaction Diagram

```
┌─────────────────────────────────────────────────┐
│              Test Files                         │
│  (employee.spec.js, employee.advanced.spec.js) │
└──────────────────┬──────────────────────────────┘
                   │
                   ├─→ Imports Page Objects
                   │
┌──────────────────┼──────────────────────────────┐
│              Page Objects                       │
│  ┌──────────────▼──────────────────────────┐  │
│  │ LoginPage                               │  │
│  │ - login(username, password)             │  │
│  │ - navigateToLoginPage()                 │  │
│  └──────────────┬──────────────────────────┘  │
│                 │ Inherits                     │
│  ┌──────────────▼──────────────────────────┐  │
│  │ BasePage                                │  │
│  │ - goto(path)                            │  │
│  │ - click(selector)                       │  │
│  │ - fill(selector, text)                  │  │
│  │ - selectOption(selector, value)         │  │
│  │ - getText(selector)                     │  │
│  │ - isVisible(selector)                   │  │
│  │ - waitForNavigation()                   │  │
│  └──────────────┬──────────────────────────┘  │
│                 │                             │
│  ┌──────────────▼──────────────────────────┐  │
│  │ EmployeeListPage                        │  │
│  │ - navigateToEmployeeList()              │  │
│  │ - clickCreateNewButton()                │  │
│  │ - searchEmployee(name)                  │  │
│  │ - isTableVisible()                      │  │
│  │ - getEmployeeCount()                    │  │
│  └──────────────┬──────────────────────────┘  │
│                 │                             │
│  ┌──────────────▼──────────────────────────┐  │
│  │ EmployeeCreatePage                      │  │
│  │ - fillEmployeeDetails(data)             │  │
│  │ - createEmployee(data)                  │  │
│  │ - isCreatePageDisplayed()               │  │
│  │ - getPageTitle()                        │  │
│  └─────────────────────────────────────────┘  │
└──────────────┬──────────────────────────────┘
               │ Uses
┌──────────────▼──────────────────────────────────┐
│              Test Data                         │
│  - loginCredentials                            │
│  - employeeTestData                            │
│  - invalidEmployeeData                         │
└──────────────┬──────────────────────────────────┘
               │ Sends Browser Actions
┌──────────────▼──────────────────────────────────┐
│           Playwright Browser API               │
│  - goto(url)                                   │
│  - click()                                     │
│  - fill()                                      │
│  - selectOption()                              │
│  - waitForNavigation()                         │
└──────────────┬──────────────────────────────────┘
               │ Controls
┌──────────────▼──────────────────────────────────┐
│        Browser Instances                       │
│  - Chromium                                    │
│  - Firefox                                     │
│  - WebKit                                      │
└──────────────┬──────────────────────────────────┘
               │ Accesses
┌──────────────▼──────────────────────────────────┐
│         Application Under Test                 │
│  http://eaapp.somee.com                       │
│  - Login Page                                  │
│  - Employee List Page                          │
│  - Create Employee Form                        │
└────────────────────────────────────────────────┘
```

---

## Data Flow Diagram

```
Test Case
   │
   ├─→ Test Data (testData.js)
   │     ├─ loginCredentials
   │     └─ employeeTestData
   │
   └─→ Page Object Methods
         │
         ├─→ Selectors (CSS/XPath)
         │
         ├─→ Playwright Browser API
         │     ├─ goto()
         │     ├─ click()
         │     ├─ fill()
         │     ├─ selectOption()
         │     └─ waitForNavigation()
         │
         └─→ Web Application
               │
               ├─→ Response
               │     ├─ Page Content
               │     ├─ Element States
               │     └─ Navigation URL
               │
               └─→ Assertion
                     ├─ expect(page).toHaveURL()
                     ├─ expect(element).toBeVisible()
                     ├─ expect(element).toHaveText()
                     └─ Results Report
```

---

## File Dependency Tree

```
Tests
├── employee.spec.js
│   ├── LoginPage.js
│   ├── EmployeeListPage.js
│   ├── EmployeeCreatePage.js
│   └── testData.js
│
└── employee.advanced.spec.js
    ├── LoginPage.js
    ├── EmployeeListPage.js
    ├── EmployeeCreatePage.js
    └── testData.js

Page Objects
├── LoginPage.js
│   └── BasePage.js
├── EmployeeListPage.js
│   └── BasePage.js
└── EmployeeCreatePage.js
    └── BasePage.js

Utils
└── testData.js

Config
├── playwright.config.js
├── package.json
└── .gitignore
```

---

## Test Execution Sequence Diagram

```
Test Start
    │
    ├─→ beforeEach()
    │     ├─ Create LoginPage instance
    │     ├─ Create EmployeeListPage instance
    │     └─ Create EmployeeCreatePage instance
    │
    ├─→ Test Actions
    │     ├─ loginPage.navigateToLoginPage()
    │     ├─ loginPage.login(username, password)
    │     ├─ employeeListPage.navigateToEmployeeList()
    │     ├─ employeeListPage.clickCreateNewButton()
    │     ├─ employeeCreatePage.fillEmployeeDetails(data)
    │     └─ employeeCreatePage.createEmployee(data)
    │
    ├─→ Assertions
    │     ├─ expect(page).toHaveURL()
    │     ├─ expect(element).toBeVisible()
    │     └─ expect(element).toHaveText()
    │
    ├─→ Test Result
    │     ├─ PASSED ✓
    │     ├─ FAILED ✗
    │     └─ SKIPPED ⊘
    │
    └─→ Cleanup
         └─ Browser close (automatic)
```

---

## Configuration Layers

```
playwright.config.js
├─ Base URL: http://eaapp.somee.com
├─ Test Directory: ./tests
├─ Report Type: HTML
├─ Browsers:
│  ├─ Chromium
│  ├─ Firefox
│  └─ WebKit
├─ Screenshot: On failure
├─ Trace: On first retry
└─ Timeouts: Default

package.json
├─ Test Scripts:
│  ├─ test (headless)
│  ├─ test:headed
│  ├─ test:debug
│  ├─ test:ui
│  └─ test:report
└─ Dependencies:
   └─ @playwright/test
```

---

## Framework Benefits

```
┌─────────────────────────────────────┐
│   Framework Design Benefits          │
├─────────────────────────────────────┤
│                                     │
│  Page Object Model                  │
│  ├─ Centralized Selectors           │
│  ├─ Easy Maintenance                │
│  └─ Reusable Components             │
│                                     │
│  Test Organization                  │
│  ├─ Clear Structure                 │
│  ├─ Modular Tests                   │
│  └─ Easy Scaling                    │
│                                     │
│  Data Management                    │
│  ├─ Centralized Test Data           │
│  ├─ Easy Updates                    │
│  └─ Multiple Test Cases             │
│                                     │
│  Configuration                      │
│  ├─ Multiple Browsers               │
│  ├─ HTML Reports                    │
│  └─ CI/CD Ready                     │
│                                     │
│  Documentation                      │
│  ├─ Setup Guides                    │
│  ├─ Architecture Docs               │
│  └─ Code Examples                   │
│                                     │
└─────────────────────────────────────┘
```

---

## Scalability Path

```
Phase 1: Foundation ✓
├─ Page Object Model
├─ Basic Tests
└─ Test Data

Phase 2: Expansion
├─ Additional Test Suites
├─ Advanced Scenarios
└─ Edge Cases

Phase 3: Enhancement
├─ Performance Tests
├─ Visual Regression
└─ Data-Driven Tests

Phase 4: Integration
├─ CI/CD Pipeline
├─ Parallel Execution
└─ Continuous Monitoring
```

---

## Performance Considerations

```
Test Execution Optimization:
├─ Parallel Execution
│  └─ Reduces total time by 40-50%
├─ Headless Mode
│  └─ Faster than headed mode
├─ Focused Tests
│  └─ Run specific test patterns
└─ Resource Management
   └─ Optimize browser instances

Typical Timings:
├─ Single Test: 15-20 seconds
├─ Full Suite: 3-4 minutes (sequential)
├─ Full Suite: 2-3 minutes (parallel)
└─ Parallel Execution: 40-50% faster
```

---

## Summary

This framework provides:
- ✓ Clean architecture with Page Object Model
- ✓ Comprehensive test coverage (12 tests)
- ✓ Centralized test data management
- ✓ Multiple browser support
- ✓ HTML reporting and tracing
- ✓ CI/CD ready setup
- ✓ Scalable and maintainable structure
- ✓ Complete documentation

---

**Architecture Version**: 1.0
**Last Updated**: November 15, 2025
