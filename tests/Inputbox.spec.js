import{test,expect}from'@playwright/test'
test('Handle Inputbox',async({page})=>{
    await page.goto('https://www.saucedemo.com/')
    await expect(await page.locator("#user-name")).toBeEmpty
    await expect(await page.locator("#user-name")).toBeEditable
     await expect(await page.locator("#user-name")).toBeEnabled
    
    await page.locator("#user-name").fill("standard_user")
    await page.locator("#password").fill("secret_sauce")
    await page.locator("#login-button").click()
    await expect(page.locator('//div[@class="app_logo"]')).toBeVisible()
    await expect(page.locator('//div[@class="app_logo"]')).toHaveText('Swag Labs')
    const text=await page.locator('//div[@class="app_logo"]').textContent()
    console.log('The text is:',text)
    await page.waitForTimeout( 5000) //pausing the code
    

})