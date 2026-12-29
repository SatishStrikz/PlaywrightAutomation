import {test,expect}from'@playwright/test'

test('BuiltinLocators',async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    const Logo=page.getByAltText('company-branding') //mostly this attritube we can see for images
    expect(Logo).toBeVisible
    const Uname=page.getByPlaceholder('Username')
    expect(Uname).toBeVisible
    Uname.fill('Admin')
    await page.getByPlaceholder('Password').fill('admin123')
    page.getByRole('button', { type: 'submit' }).click
    const text=page.getByText('manda user')
expect(text).toBeVisible
await page.getByRole('link', { name: 'Admin' }).click
//  const EmpNames=page.$$("//div[@class='header' and normalize-space()='Employee Name']/following-sibling::div[@class='data']")
// for(const EmpName of EmpNames){
//     const Names=EmpName.textContent()
//     console.log(Names)
// }


})