import {test, expect, Locator} from '@playwright/test';


test('Dropdown task', async({page})=>{
    test.setTimeout(8000);

await page.goto("https://testautomationpractice.blogspot.com/");
await page.waitForTimeout(3000);

const country_text= await page.locator('#country').selectOption('Canada'); //select by value
const country_label = await page.locator('#country').selectOption({label:"India"}); //select by Label
const country_index = await page.locator('#country').selectOption({index: 2}); //select by index


console.log("The selected country by text is: ", country_text);
console.log("The selected country by label is: ", country_label);
console.log("The selected country by index is: ", country_index);

/*
const dropdown_options = page.locator('#country option');
await expect(dropdown_options).toHaveCount(10);
console.log(dropdown_options.count());
*/

//assertions:

const text= await page.locator('#country').textContent();
console.log(text);
await expect(text?.includes("India")).toBeTruthy();


})