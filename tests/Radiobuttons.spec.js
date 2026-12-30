import{test,expect}from'@playwright/test'
test('Handle Inputbox',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.locator('#male').check()
    await expect(page.locator('#male')).toBeChecked()
    await expect(page.locator('#male').isChecked()).toBeTruthy()
    await expect(page.locator('#female')).not.toBeChecked()
    await page.waitForTimeout(5000)

    

})