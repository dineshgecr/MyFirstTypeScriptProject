import { test, expect } from '@playwright/test';

test('Diagnostic: Inspect Login Page', async ({ page }) => {
  console.log('\n🔍 Navigating to login page...');
  await page.goto('http://eaapp.somee.com/Account/Login');
  
  console.log('⏳ Waiting for navigation...');
  await page.waitForLoadState('networkidle');
  
  console.log('\n📄 Page Title:', await page.title());
  console.log('📍 Current URL:', page.url());
  console.log('📏 Page Content Length:', (await page.content()).length);
  
  // Get all buttons on the page
  const buttons = await page.locator('button').all();
  console.log(`\n🔘 Found ${buttons.length} buttons:`);
  for (let i = 0; i < buttons.length; i++) {
    const text = await buttons[i].textContent();
    const type = await buttons[i].getAttribute('type');
    console.log(`   Button ${i + 1}: "${text?.trim()}" (type: ${type})`);
  }
  
  // Get all input fields
  const inputs = await page.locator('input').all();
  console.log(`\n📝 Found ${inputs.length} input fields:`);
  for (let i = 0; i < inputs.length; i++) {
    const name = await inputs[i].getAttribute('name');
    const type = await inputs[i].getAttribute('type');
    const placeholder = await inputs[i].getAttribute('placeholder');
    console.log(`   Input ${i + 1}: name="${name}", type="${type}", placeholder="${placeholder}"`);
  }
  
  // Take a screenshot
  await page.screenshot({ path: 'test-results/login-page-diagnostic.png' });
  console.log('\n📸 Screenshot saved to: test-results/login-page-diagnostic.png');
  
  // Get page HTML (first 1000 chars)
  const html = await page.content();
  console.log('\n📋 Page HTML (first 500 chars):');
  console.log(html.substring(0, 500));
});
