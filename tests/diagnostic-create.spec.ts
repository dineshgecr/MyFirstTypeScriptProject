import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { EmployeeListPage } from '../pages/EmployeeListPage';
import { loginCredentials } from '../utils/testData';

test('Diagnostic: Inspect Create Employee Page', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const employeeListPage = new EmployeeListPage(page);

  // Login
  await loginPage.navigateToLoginPage();
  await loginPage.login(loginCredentials.username, loginCredentials.password);
  
  // Navigate to employee list
  await employeeListPage.navigateToEmployeeList();
  
  // Click create new
  await employeeListPage.clickCreateNewButton();
  
  // Now inspect the create form
  console.log('\n📄 Page Title:', await page.title());
  console.log('📍 Current URL:', page.url());
  
  // Get all buttons on the page
  const buttons = await page.locator('button').all();
  console.log(`\n🔘 Found ${buttons.length} buttons:`);
  for (let i = 0; i < buttons.length; i++) {
    const text = await buttons[i].textContent();
    const type = await buttons[i].getAttribute('type');
    const id = await buttons[i].getAttribute('id');
    const className = await buttons[i].getAttribute('class');
    console.log(`   Button ${i + 1}: text="${text?.trim()}", type="${type}", id="${id}", class="${className}"`);
  }
  
  // Get input fields
  const inputs = await page.locator('input').all();
  console.log(`\n📝 Found ${inputs.length} input fields:`);
  for (let i = 0; i < inputs.length; i++) {
    const name = await inputs[i].getAttribute('name');
    const type = await inputs[i].getAttribute('type');
    const id = await inputs[i].getAttribute('id');
    console.log(`   Input ${i + 1}: name="${name}", type="${type}", id="${id}"`);
  }

  // Get select dropdowns
  const selects = await page.locator('select').all();
  console.log(`\n📋 Found ${selects.length} select fields:`);
  for (let i = 0; i < selects.length; i++) {
    const name = await selects[i].getAttribute('name');
    const id = await selects[i].getAttribute('id');
    console.log(`   Select ${i + 1}: name="${name}", id="${id}"`);
  }
  
  // Take a screenshot
  await page.screenshot({ path: 'test-results/create-employee-page-diagnostic.png' });
  console.log('\n📸 Screenshot saved to: test-results/create-employee-page-diagnostic.png');
});
