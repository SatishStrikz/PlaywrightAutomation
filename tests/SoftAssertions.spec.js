import{test,expect}from'@playwright/test'
test('Soft Assertions',async({page})=>{
    await page.goto('https://demoblaze.com/')
    await expect(page).toHaveURL('https://demoblaze.com/')//Hard Assertions
    // expect(page.locator('#nava')).toBeVisible
    expect.soft(page.locator('$nava')).toBeVisible //Soft assertion will not stop the test execution even the step got failed, it will continue to next step
//Soft assertion will not stop the test execution even the step got failed, it will continue to next step
    await expect(page.locator('#cat')).toHaveText('CATEGORIES')



})