import {test,expect} from '@playwright/test'

test('DropDowns',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.locator('//label[@for="colors"]').scrollIntoViewIfNeeded()

    await page.locator('#country').selectOption({label:'India'}) //visible text

    await page.locator('#country').selectOption({label:'Germany'}) //visible text

    await page.locator('#country').selectOption({value:'uk'}) //attribute

    await page.locator('#country').selectOption({index:4}) //index

    const options = await page.$$('#country option')

    const leng = options.length

    console.log(leng)

    for(const option of options){

        const text = await option.textContent()

        if(leng == 10){
            console.log(text)
        }

        if(text.includes('India')){
            console.log(text)
        }

    }

})