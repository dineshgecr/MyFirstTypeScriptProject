import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { EmployeeListPage } from '../pages/EmployeeListPage';
import { EmployeeCreatePage } from '../pages/EmployeeCreatePage';
import { loginCredentials, EmployeeData } from '../utils/testData';

test('Quick workflow: Login and Create Employee', async ({ page }) => {
  // Initialize page objects
  const loginPage = new LoginPage(page);
  const employeeListPage = new EmployeeListPage(page);
  const employeeCreatePage = new EmployeeCreatePage(page);

  // Create employee data
  const newEmployee: EmployeeData = {
    name: 'John Doe',
    salary: '80000',
    durationWorked: '5',
    grade: '2',
    email: 'john.doe@company.com',
  };

  // Step 1: Login
  console.log('Step 1: Navigating to login page...');
  await loginPage.navigateToLoginPage();

  console.log('Step 2: Logging in with credentials...');
  await loginPage.login(loginCredentials.username, loginCredentials.password);
  await expect(page).toHaveURL(/.*\/$/);
  console.log('✓ Login successful');

  // Step 2: Navigate to Employee List
  console.log('\nStep 3: Navigating to Employee List...');
  await employeeListPage.navigateToEmployeeList();
  await expect(page).toHaveURL(/.*\/Employee/);
  const employeeCount = await employeeListPage.getEmployeeCount();
  console.log(`✓ Employee List displayed with ${employeeCount} existing employees`);

  // Step 3: Click Create New
  console.log('\nStep 4: Clicking Create New button...');
  await employeeListPage.clickCreateNewButton();
  await expect(page).toHaveURL(/.*\/Employee\/Create/);
  console.log('✓ Create Employee form displayed');

  // Step 4: Fill and Create Employee
  console.log('\nStep 5: Filling employee details...');
  console.log(`  - Name: ${newEmployee.name}`);
  console.log(`  - Email: ${newEmployee.email}`);
  console.log(`  - Salary: ${newEmployee.salary}`);
  console.log(`  - Duration: ${newEmployee.durationWorked} years`);
  console.log(`  - Grade: ${newEmployee.grade}`);

  await employeeCreatePage.createEmployee(newEmployee);
  await expect(page).toHaveURL(/.*\/Employee\/Index/);
  console.log('✓ Employee created successfully');

  // Step 5: Verify Employee in List
  console.log('\nStep 6: Verifying employee in list...');
  const nameCell = page.locator(`text=${newEmployee.name}`);
  const emailCell = page.locator(`text=${newEmployee.email}`);
  const salaryCell = page.locator(`text=${newEmployee.salary}`);

  await expect(nameCell).toBeVisible();
  await expect(emailCell).toBeVisible();
  await expect(salaryCell).toBeVisible();

  console.log(`✓ Employee '${newEmployee.name}' verified in the list`);
  console.log('\n✅ Workflow completed successfully!');
});
