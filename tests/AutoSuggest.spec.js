import { test, expect } from '@playwright/test';

test.use({ headless: false });   // redBus appears to block headless browsers

//To get the xpath of AutoSuggestive dropdowns we need to do CTR+Shift+P and typr rendering
//Scroll down inside that Rendering panel (below "Paint flashing"). Drag its top edge up if it's too small.
//Tick Emulate a focused page.

test('AutoSuggestDropdown', async ({ page }) => {
    await page.goto('https://www.redbus.in/');
    await page.locator('#srcinput').fill('Hyderabad');
    await page.waitForSelector("//div[@class='treeViewContainer___5b0a47']//child::i//following-sibling::div");
    const FromCity=await page.$$("//div[@class='treeViewContainer___5b0a47']//child::i//following-sibling::div");
    for(const from of FromCity){
        const option=await from.textContent()
        console.log(option.trim())
        if(option.includes('MiyapurHyderabad')){
            await from.click()        }

    }
    await page.waitForTimeout(5000)


  
});