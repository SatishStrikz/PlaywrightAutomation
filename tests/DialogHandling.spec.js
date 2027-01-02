import{test,expect}from'@playwright/test';
test.beforeEach(async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
});
test('NormalHandleDialogs',async({page})=>{
    // await page.goto('https://testautomationpractice.blogspot.com/');
    page.on('dialog',async dialog=>{ //Enabling Alert Handling
        expect (dialog.type()).toContain('alert');
        expect(dialog.message()).toContain('I am an alert box!');
        await dialog.accept(); //it will close alert by using ok button

    })
    await page.locator("(//button[normalize-space()='Simple Alert'])[1]").click();
    await page.waitForTimeout(5000)


})
test('ConfirmationDialogs',async({page})=>{
    // await page.goto('https://testautomationpractice.blogspot.com/');
    page.on('dialog',async dialog=>{
        expect(dialog.type()).toContain('confirm')
        expect(dialog.message()).toContain('Press a button!')
        await dialog.dismiss(); //it will close alert by using cancel button

    })
    await page.locator("(//button[normalize-space()='Confirmation Alert'])[1]").click();
    await expect(page.locator('#demo')).toHaveText('You pressed Cancel!')
    await page.waitForTimeout(5000)


})
test('PromptDialogs',async({page})=>{
    // await page.goto('https://testautomationpractice.blogspot.com/');
    page.on('dialog',async dialog=>{
        expect(dialog.type()).toContain('prompt')
        expect(dialog.message()).toContain('Please enter your name:')
        expect(dialog.defaultValue()).toContain('Harry Potter')


        await dialog.accept('Strikz'); //it will close alert by using cancel button

    })
    await page.locator('#promptBtn').click();
    await expect(page.locator('#demo')).toHaveText('Hello Strikz! How are you today?')
    await page.waitForTimeout(5000)


})