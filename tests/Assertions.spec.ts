import { test, expect } from '@playwright/test';

//Perform Mouse Hover on the specified element
test('Assertions', async({page})=>{
    test.setTimeout(10000);

await page.goto("https://www.nopcommerce.com/en/register?returnUrl=%2Fen");
await page.waitForTimeout(3000);

await expect(page).toHaveTitle('Register - nopCommerce');

await expect(await page.locator("[title='nopCommerce']")).toBeVisible();

await expect(await page.locator("#register-button")).toBeEnabled();
//await expect(await page.locator("#register-button")).toBeDisabled();

//(SoftAssertions)...............

//toHaveAttribute
await expect.soft(await page.locator('#FirstName')).toHaveAttribute('name');

//toHaveText
await expect.soft(await page.locator("//h1[text()='Register']")).toHaveText('Register');

//toContainText
await expect.soft(await page.locator("//h1[text()='Register']")).toContainText('Regi');

})
