import { test, expect } from '@playwright/test';
//Code is a test generator with which we can automatically record the tests
//npx playwright codegen
//npx playwright codegen --help
//npx playwright codegen -o tests/codegen.spec.js
//npx playwright codegen --target javascript
// npx playwright codegen -b chromium  
//npx playwright codegen --device "iPhone 13" 
//npx playwright codegen --viewport-size "1280,720"
test('test', async ({ page }) => {
  await page.goto('https://demoblaze.com/');
  await page.getByRole('link', { name: 'Phones' }).click();
  await page.getByRole('link', { name: 'Phones' }).click();
  await page.getByRole('link', { name: 'Laptops' }).click();
  await page.getByRole('link', { name: 'Sony vaio i5' }).click();
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'Add to cart' }).click();
  await page.getByRole('link', { name: 'Home (current)' }).click();
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').click();
  await page.locator('#loginusername').fill('pavanol');
  await page.locator('#loginpassword').click();
  await page.locator('#loginpassword').fill('test@123');
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.getByRole('link', { name: 'Welcome pavanol' }).click();
  await page.getByRole('link', { name: 'Log out' }).click();
});