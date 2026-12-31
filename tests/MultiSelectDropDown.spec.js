import {test,expect} from '@playwright/test'

test('MultilpeSelectDropDowns',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.locator('//label[@for="colors"]').scrollIntoViewIfNeeded()

    await page.locator('#colors').selectOption(['red','blue','green']) //to select multiple values
    const content=await page.locator('#colors').textContent();
    expect(content.includes('Blue')).toBeTruthy();
    expect(content.includes('Black')).toBeFalsy();
    const options=page.locator('#colors option');
    await expect(options).toHaveCount(7);
    
    const animals=await page.$$('#animals option');
    
    for(const animal of animals){
        const AN=await animal.textContent();
       
        console.log(AN.trim())
    }
    console.log('The number of animals are:', animals.length)
    expect(animals.length).toBe(10);
    
    await page.waitForTimeout(5000);




    

})