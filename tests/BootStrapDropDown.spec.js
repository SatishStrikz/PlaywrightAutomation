import { test, expect } from '@playwright/test';

test('BootstrapDropdown', async ({ page }) => {
    await page.goto('https://davidstutz.github.io/bootstrap-multiselect/');

    const dropdown = page.locator('#example-getting-started + div.btn-group');
    await dropdown.locator('button.multiselect').click();   // open the dropdown

    const options = dropdown.locator('button.multiselect-option');
    await expect(options).toHaveCount(6);

    for (const value of await options.all()) {
        const output = await value.textContent();
         console.log(output.trim());
    
        if(output.includes('Cheese')||output.includes('Tomatoes')){
            await value.click();
        }
        
    }
       for (const value of await options.all()) {
        const output = await value.textContent();
    
        if(output.includes('Cheese')||output.includes('Tomatoes')){
            await value.click();
        }
        
    }

    await options.filter({ hasText: 'Mushrooms' }).click();    // select one
});