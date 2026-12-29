import{test,expect} from '@playwright/test'
test('LocateMultipleElemets',async({page})=>{
    await page.goto('https://demoblaze.com/index.html')
    const links=await page.$$('a')
    for(const link of links){
        const linktext=await link.textContent()
        console.log(linktext)

    }
    // page.waitForSelector("//div[@id='tbodyid']//div/h4/a")
    const products =await page.$$("//div[@id='tbodyid']//div/h4/a")
    for(const product of products ){
        const productName=await product.textContent()
        console.log(productName)

    }

})
//java -jar "$HOME\Downloads\jenkins.war" --httpPort=8080
//npx playwright show-report "$HOME\.jenkins\workspace\PlaywrightAutomation\playwright-report"