import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { EmployeeListPage } from '../pages/EmployeeListPage';
import { EmployeeCreatePage } from '../pages/EmployeeCreatePage';
import { loginCredentials, employeeTestData } from '../utils/testData';

test.describe('Employee Management Application - End to End Tests', () => {
  let loginPage: LoginPage;
  let employeeListPage: EmployeeListPage;
  let employeeCreatePage: EmployeeCreatePage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    employeeListPage = new EmployeeListPage(page);
    employeeCreatePage = new EmployeeCreatePage(page);
  });

  test('User should be able to login successfully', async ({ page }) => {
    // Arrange
    await loginPage.navigateToLoginPage();

    // Act
    await loginPage.login(loginCredentials.username, loginCredentials.password);

    // Assert
    await expect(page).toHaveURL(/.*\/$/);
    const pageTitle = await page.title();
    expect(pageTitle).toContain('Home - Execute Automation Employee App');
  });

  test('User should be able to navigate to Employee List', async ({ page }) => {
    // Arrange
    await loginPage.navigateToLoginPage();
    await loginPage.login(loginCredentials.username, loginCredentials.password);

    // Act
    await employeeListPage.navigateToEmployeeList();

    // Assert
    await expect(page).toHaveURL(/.*\/Employee/);
    const isTableVisible = await employeeListPage.isTableVisible();
    expect(isTableVisible).toBeTruthy();
  });

  test('User should be able to click Create New button', async ({ page }) => {
    // Arrange
    await loginPage.navigateToLoginPage();
    await loginPage.login(loginCredentials.username, loginCredentials.password);
    await employeeListPage.navigateToEmployeeList();

    // Act
    await employeeListPage.clickCreateNewButton();

    // Assert
    await expect(page).toHaveURL(/.*\/Employee\/Create/);
    const isCreatePageDisplayed = await employeeCreatePage.isCreatePageDisplayed();
    expect(isCreatePageDisplayed).toBeTruthy();
  });

  test('User should be able to create a new employee with valid details', async ({ page }) => {
    // Arrange
    await loginPage.navigateToLoginPage();
    await loginPage.login(loginCredentials.username, loginCredentials.password);
    await employeeListPage.navigateToEmployeeList();
    await employeeListPage.clickCreateNewButton();

    // Act
    await employeeCreatePage.createEmployee(employeeTestData);

    // Assert
    await expect(page).toHaveURL(/.*\/Employee\/Index/);
    // Verify the newly created employee appears in the list
    const employeeCell = page.locator(`text=${employeeTestData.name}`);
    await expect(employeeCell).toBeVisible();
  });

  test('Complete user workflow - Login, Navigate and Create Employee', async ({ page }) => {
    // Arrange & Act
    // Step 1: Navigate to login page
    await loginPage.navigateToLoginPage();

    // Step 2: Login with credentials
    await loginPage.login(loginCredentials.username, loginCredentials.password);
    await expect(page).toHaveURL(/.*\/$/);

    // Step 3: Navigate to Employee List
    await employeeListPage.navigateToEmployeeList();
    await expect(page).toHaveURL(/.*\/Employee/);
    const employeeCount1 = await employeeListPage.getEmployeeCount();
    console.log(`Initial employee count: ${employeeCount1}`);

    // Step 4: Click Create New button
    await employeeListPage.clickCreateNewButton();
    await expect(page).toHaveURL(/.*\/Employee\/Create/);

    // Step 5: Fill and submit employee form
    await employeeCreatePage.createEmployee(employeeTestData);
    await expect(page).toHaveURL(/.*\/Employee\/Index/);

    // Assert
    const employeeNameCell = page.locator(`text=${employeeTestData.name}`);
    await expect(employeeNameCell).toBeVisible();

    const employeeEmail = page.locator(`text=${employeeTestData.email}`);
    await expect(employeeEmail).toBeVisible();

    console.log(`Employee '${employeeTestData.name}' created successfully!`);
  });

  test('Verify employee details after creation', async ({ page }) => {
    // Arrange
    await loginPage.navigateToLoginPage();
    await loginPage.login(loginCredentials.username, loginCredentials.password);
    await employeeListPage.navigateToEmployeeList();
    await employeeListPage.clickCreateNewButton();

    // Act
    await employeeCreatePage.createEmployee(employeeTestData);

    // Assert - Verify all employee details are displayed correctly
    const nameCell = page.locator(`text=${employeeTestData.name}`);
    const emailCell = page.locator(`text=${employeeTestData.email}`);
    const salaryCell = page.locator(`text=${employeeTestData.salary}`);
    const durationCell = page.locator(`text=${employeeTestData.durationWorked}`);

    await expect(nameCell).toBeVisible();
    await expect(emailCell).toBeVisible();
    await expect(salaryCell).toBeVisible();
    await expect(durationCell).toBeVisible();
  });
});
