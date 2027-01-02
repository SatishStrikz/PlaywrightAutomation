import { test, expect } from '@playwright/test';
//Expand the hidden dropdown now open dev tools and go to console and type setTimeout(() => { debugger; }, 5000); and hit enter
//Now got elements and take the xpath of the hidden elements
test('test', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'PIM' }).click();
  await page.locator('body > div:nth-child(3) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > form:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)').click()
 await page.waitForTimeout(3000)
  const options= await page.locator("//div[@role='listbox']//span")
 for (const value of  await options.all()){
  const output=await value.textContent();
  console.log(output);
  if(output.includes('QA Engineer')){
    await value.click();
    break;
  }

 }
 await page.waitForTimeout(5000)
});