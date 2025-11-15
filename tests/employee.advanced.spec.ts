import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { EmployeeListPage } from '../pages/EmployeeListPage';
import { EmployeeCreatePage } from '../pages/EmployeeCreatePage';
import { loginCredentials, EmployeeData } from '../utils/testData';

test.describe('Employee Management - Advanced Scenarios', () => {
  let loginPage: LoginPage;
  let employeeListPage: EmployeeListPage;
  let employeeCreatePage: EmployeeCreatePage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    employeeListPage = new EmployeeListPage(page);
    employeeCreatePage = new EmployeeCreatePage(page);
  });

  test('Create multiple employees in sequence', async ({ page }) => {
    // Arrange
    const employees: EmployeeData[] = [
      {
        name: 'Alice Smith',
        salary: '75000',
        durationWorked: '5',
        grade: '2',
        email: 'alice.smith@company.com',
      },
      {
        name: 'Bob Johnson',
        salary: '65000',
        durationWorked: '4',
        grade: '2',
        email: 'bob.johnson@company.com',
      },
    ];

    // Act & Assert
    await loginPage.navigateToLoginPage();
    await loginPage.login(loginCredentials.username, loginCredentials.password);
    await employeeListPage.navigateToEmployeeList();

    for (const employee of employees) {
      await employeeListPage.clickCreateNewButton();
      await employeeCreatePage.createEmployee(employee);
      const nameCell = page.locator(`text=${employee.name}`);
      await expect(nameCell).toBeVisible();
      await employeeListPage.navigateToEmployeeList();
    }

    console.log('✓ Multiple employees created successfully');
  });

  test('Verify employee with different grade levels', async ({ page }) => {
    // Arrange
    const grades: string[] = ['1', '2', '3', '4']; // Junior, Middle, Senior, CLevel
    const gradeNames: string[] = ['Junior', 'Middle', 'Senior', 'CLevel'];

    // Act & Assert
    await loginPage.navigateToLoginPage();
    await loginPage.login(loginCredentials.username, loginCredentials.password);
    await employeeListPage.navigateToEmployeeList();

    for (let i = 0; i < grades.length; i++) {
      const employeeData: EmployeeData = {
        name: `Grade${gradeNames[i]}Employee`,
        salary: String(50000 + i * 10000),
        durationWorked: String(i + 1),
        grade: grades[i],
        email: `grade${i}@company.com`,
      };

      await employeeListPage.clickCreateNewButton();
      await employeeCreatePage.createEmployee(employeeData);
      const nameCell = page.locator(`text=${employeeData.name}`);
      await expect(nameCell).toBeVisible();
      await employeeListPage.navigateToEmployeeList();
    }

    console.log('✓ Employees with different grades created successfully');
  });

  test('Verify employee list shows created employee', async ({ page }) => {
    // Arrange
    const newEmployee: EmployeeData = {
      name: 'Charlie Davis',
      salary: '85000',
      durationWorked: '6',
      grade: '3',
      email: 'charlie.davis@company.com',
    };

    // Act
    await loginPage.navigateToLoginPage();
    await loginPage.login(loginCredentials.username, loginCredentials.password);
    await employeeListPage.navigateToEmployeeList();
    const initialCount = await employeeListPage.getEmployeeCount();

    await employeeListPage.clickCreateNewButton();
    await employeeCreatePage.createEmployee(newEmployee);

    // Assert
    const nameCell = page.locator(`text=${newEmployee.name}`);
    const emailCell = page.locator(`text=${newEmployee.email}`);
    const salaryCell = page.locator(`text=${newEmployee.salary}`);

    await expect(nameCell).toBeVisible();
    await expect(emailCell).toBeVisible();
    await expect(salaryCell).toBeVisible();

    // Verify list still displays correctly
    const isTableVisible = await employeeListPage.isTableVisible();
    expect(isTableVisible).toBeTruthy();

    console.log(`✓ Employee created and verified in list (Initial: ${initialCount} employees)`);
  });

  test('Session persistence - Stay logged in during operations', async ({ page }) => {
    // Arrange & Act
    await loginPage.navigateToLoginPage();
    await loginPage.login(loginCredentials.username, loginCredentials.password);

    // Perform multiple operations
    for (let i = 0; i < 3; i++) {
      await employeeListPage.navigateToEmployeeList();
      const count = await employeeListPage.getEmployeeCount();
      expect(count).toBeGreaterThan(0);
    }

    // Assert - Still logged in
    const pageTitle = await page.title();
    expect(pageTitle).toContain('Execute Automation Employee App');

    console.log('✓ Session persisted through multiple operations');
  });

  test('Create employee with maximum salary', async ({ page }) => {
    // Arrange
    const maxSalaryEmployee: EmployeeData = {
      name: 'Executive Officer',
      salary: '999999',
      durationWorked: '20',
      grade: '4',
      email: 'executive@company.com',
    };

    // Act
    await loginPage.navigateToLoginPage();
    await loginPage.login(loginCredentials.username, loginCredentials.password);
    await employeeListPage.navigateToEmployeeList();
    await employeeListPage.clickCreateNewButton();
    await employeeCreatePage.createEmployee(maxSalaryEmployee);

    // Assert
    const salaryCell = page.locator(`text=${maxSalaryEmployee.salary}`);
    await expect(salaryCell).toBeVisible();

    console.log('✓ Employee with maximum salary created successfully');
  });

  test('Employee form validation - All fields required', async ({ page }) => {
    // Arrange
    await loginPage.navigateToLoginPage();
    await loginPage.login(loginCredentials.username, loginCredentials.password);
    await employeeListPage.navigateToEmployeeList();
    await employeeListPage.clickCreateNewButton();

    // Assert - All form fields should be visible
    const isNameFieldVisible = await page.isVisible('input[name="Name"]');
    const isSalaryFieldVisible = await page.isVisible('input[name="Salary"]');
    const isDurationFieldVisible = await page.isVisible('input[name="DurationWorked"]');
    const isEmailFieldVisible = await page.isVisible('input[name="Email"]');
    const isGradeDropdownVisible = await page.isVisible('select[name="Grade"]');

    expect(isNameFieldVisible).toBeTruthy();
    expect(isSalaryFieldVisible).toBeTruthy();
    expect(isDurationFieldVisible).toBeTruthy();
    expect(isEmailFieldVisible).toBeTruthy();
    expect(isGradeDropdownVisible).toBeTruthy();

    console.log('✓ All required form fields are visible');
  });
});
