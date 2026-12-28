const { test, expect } = require('@playwright/test');

//JS is asynchronised programmed language. It will not depend on previous steps
//To make it depend on the previous step we need to use async and await
//async((make a function to return promise)
//await(makes the function wait for the promise)
//Page is a fixture,A fixture is something Playwright sets up for your test before it runs and cleans up afterwards.

test('HomePage', async ({ page }) => {   
  await page.goto('https://demoblaze.com/');

  const Title=await page.title();
  console.log('pageTitle is:',Title);

  await expect(page).toHaveTitle('STORE');
  await expect(page).toHaveURL('https://demoblaze.com/');
  
});


test('Click the Phones',async ({page})=>{
  
  page.locator('body > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > a:nth-child(2)').click;
  page.close;

})