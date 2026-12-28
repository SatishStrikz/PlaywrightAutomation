import {test,expect}from'@playwright/test'

test('Locators',async({page})=>{
   await page.goto('https://demoblaze.com/')
   // page.locator('#login2').click
   await page.click("//a[@id='login2']");
   await page.fill("//input[@id='loginusername']",'pavanol')
   // await page.type("#loginusername")
   await page.locator("#loginpassword").fill("test@123")
   await page.click("//button[normalize-space()='Log in']")
   const logoutlink=page.locator("#logout2")
   expect(logoutlink).toBeVisible

   page.close

})