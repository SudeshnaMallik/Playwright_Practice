
import { test, expect } from '@playwright/test';

test.only('page load', async({page})=>{
    test.setTimeout(8000);

    
    await page.goto("https://www.saucedemo.com/");
    page.setDefaultNavigationTimeout(12000);

    await expect(page).toHaveTitle('Swag Labs');

    await page.getByPlaceholder('Username').fill('standard_user');

    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button',{name:'Login'}).click();

    const productText = await page.getByText('Products').textContent();
    await expect(productText).toEqual('Products');
    await  page.waitForTimeout(3000);


})


