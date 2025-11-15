import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { EmployeeListPage } from '../pages/EmployeeListPage';
import { EmployeeCreatePage } from '../pages/EmployeeCreatePage';
import { loginCredentials } from '../utils/testData';

test('Create Employee - Chromium Only', async ({ page }) => {
  // Initialize page objects
  const loginPage = new LoginPage(page);
  const employeeListPage = new EmployeeListPage(page);
  const employeeCreatePage = new EmployeeCreatePage(page);

  // Meaningful employee data
  const newEmployee = {
    name: 'Sarah Johnson',
    salary: '95000',
    durationWorked: '8',
    grade: '3', // Senior
    email: 'sarah.johnson@techcorp.com',
  };

  try {
    // Step 1: Login
    console.log('📋 Step 1: Navigating to login page...');
    await loginPage.navigateToLoginPage();
    console.log('✓ Login page loaded');

    console.log('🔐 Step 2: Logging in...');
    console.log(`   Username: ${loginCredentials.username}`);
    await loginPage.login(loginCredentials.username, loginCredentials.password);
    console.log('✓ Login successful');

    // Verify home page
    await expect(page).toHaveURL(/.*\/$/);
    const pageTitle = await page.title();
    console.log(`   Page Title: ${pageTitle}`);

    // Step 2: Navigate to Employee List
    console.log('\n📊 Step 3: Navigating to Employee List...');
    await employeeListPage.navigateToEmployeeList();
    console.log('✓ Employee List page loaded');

    // Verify employee list page
    await expect(page).toHaveURL(/.*\/Employee/);
    const employeeCount = await employeeListPage.getEmployeeCount();
    console.log(`   Current employee count: ${employeeCount}`);

    // Step 3: Click Create New
    console.log('\n➕ Step 4: Clicking "Create New" button...');
    await employeeListPage.clickCreateNewButton();
    console.log('✓ Create Employee form displayed');

    // Verify create page
    await expect(page).toHaveURL(/.*\/Employee\/Create/);
    const isCreatePageDisplayed = await employeeCreatePage.isCreatePageDisplayed();
    expect(isCreatePageDisplayed).toBeTruthy();

    // Step 4: Fill and Create Employee
    console.log('\n✏️  Step 5: Filling employee details...');
    console.log(`   Full Name: ${newEmployee.name}`);
    console.log(`   Email: ${newEmployee.email}`);
    console.log(`   Salary: $${newEmployee.salary}`);
    console.log(`   Years Worked: ${newEmployee.durationWorked}`);
    console.log(`   Grade Level: ${newEmployee.grade} (Senior)`);

    await employeeCreatePage.createEmployee(newEmployee);
    console.log('✓ Employee created and submitted');

    // Verify employee was created
    await expect(page).toHaveURL(/.*\/Employee\/Index/);
    console.log('✓ Redirected to Employee List');

    // Step 5: Verify Employee in List
    console.log('\n🔍 Step 6: Verifying employee in list...');
    // Use table body to be more specific
    const tableBody = page.locator('table tbody');
    const nameCell = tableBody.locator(`text=${newEmployee.name}`).first();
    const emailCell = tableBody.locator(`text=${newEmployee.email}`).first();
    const salaryCell = tableBody.locator(`text=${newEmployee.salary}`).first();

    await expect(nameCell).toBeVisible();
    console.log(`   ✓ Name verified: ${newEmployee.name}`);

    await expect(emailCell).toBeVisible();
    console.log(`   ✓ Email verified: ${newEmployee.email}`);

    await expect(salaryCell).toBeVisible();
    console.log(`   ✓ Salary verified: $${newEmployee.salary}`);

    console.log('\n✅ TEST PASSED - Employee created successfully!');
    console.log(`\n📝 Employee Record Summary:`);
    console.log(`   Name: ${newEmployee.name}`);
    console.log(`   Email: ${newEmployee.email}`);
    console.log(`   Salary: $${newEmployee.salary}`);
    console.log(`   Duration: ${newEmployee.durationWorked} years`);
    console.log(`   Grade: Senior`);

  } catch (error) {
    console.error('\n❌ TEST FAILED');
    console.error(error);
    throw error;
  }
});
