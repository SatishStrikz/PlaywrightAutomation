import {test,expect} from '@playwright/test'

test('Handle Inputbox',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.locator('#sunday').check()

    await expect(page.locator('#sunday')).toBeChecked()

    expect(await page.locator('#sunday').isChecked()).toBeTruthy()

    expect(await page.locator('#monday').isChecked()).toBeFalsy()

    const checklocators=['#monday','#tuesday','#wednesday'];
    for(const checklocator of checklocators){ //to select multiple checkboxes
        if (!await page.locator(checklocator).isChecked())
            {
            await page.locator(checklocator).check()
        }
    }
    for(const checklocator of checklocators){ //to unselect multiple checkboxes
        if (await page.locator(checklocator).isChecked())
            {
            await page.locator(checklocator).uncheck()
        } 
       
    }

    await page.waitForTimeout(5000)

})