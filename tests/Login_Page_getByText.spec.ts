
import { test, expect } from '@playwright/test';

test.only('page load', async({page})=>{
    test.setTimeout(8000);

await page.goto("https://www.saucedemo.com/");
await page.waitForTimeout(3000);

  const productText = await page.getByText('Products').textContent();
    await expect(productText).toEqual('Products');
    await  page.waitForTimeout(3000);


})