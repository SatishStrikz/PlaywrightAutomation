import{test,expect}from'@playwright/test'
test('Assertions',async({page})=>{
    await page.goto('https://demowebshop.tricentis.com/')
    await expect(page).toHaveURL('https://demowebshop.tricentis.com/')
    await expect(page).toHaveTitle('Demo Web Shop')
    const Logo=page.locator("img[alt='Tricentis Demo Web Shop']")
    expect(Logo).toBeVisible
    const SearchBox=page.locator("#small-searchterms")
    expect(SearchBox).toBeEnabled
    const radiobtn=page.locator("label[for='pollanswers-1']")
    radiobtn.click
    expect(radiobtn).toBeChecked
    const SubscribeBtn=page.locator("#newsletter-subscribe-button")
    expect(SubscribeBtn).toHaveAttribute('type','button')
    await expect(page.locator("//strong[normalize-space()='Community poll']")).toHaveText('Community poll')
    await expect(page.locator("//strong[normalize-space()='Community poll']")).toContainText('Community')
    await expect(page.locator('#small-searchterms')).toHaveValue('Search store')
    await page.locator('#small-searchterms').fill("IPhone")
    await expect(page.locator('#small-searchterms')).toHaveValue('IPhone')
    const options=page.locator("//ul[@class='top-menu']//a[normalize-space()='Computers']/parent::li//a")
    expect(options).toHaveCount(4)
    expect(options).not.toHaveCount(3)
})