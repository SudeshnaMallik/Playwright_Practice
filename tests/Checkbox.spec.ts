import {test} from '@playwright/test';

test('Checkboxtask', async({page})=>{
 
    test.setTimeout(8000);

await page.goto("https://testautomationpractice.blogspot.com/");
await page.waitForTimeout(3000);

//check the  checkbox
await page.locator('#sunday').check();
await page.locator('#tuesday').check();
await page.locator('#friday').check();

//uncheck the  checkbox
await page.locator('#tuesday').uncheck();
//     

//Count and print the total number of checkboxes available on the page.

const no_of_checkboxes = await page.locator("//input[@class='form-check-input' and @type='checkbox']").count();
console.log(no_of_checkboxes);



const day = await page.locator("//input[@class='form-check-input' and @type='checkbox']");
console.log(day);

//multiple locators using all() 

const day2 = await page.locator('//label[text()="Days:"]/following-sibling::div[@class="form-check form-check-inline"]/child::input').all();
console.log("no of checkboxes: ", day2.length);

for (const locatorElement of day2) {
        const value = await locatorElement.getAttribute('value');
 
        console.log(value);
        if (value?.includes('tuesday')) {
            await locatorElement.check();
        }
    

}

//

//multiple locators using $$() 

const day3 = await page.$$('//label[text()="Days:"]/following-sibling::div[@class="form-check form-check-inline"]/child::input');
console.log("no of checkboxes: ", await day3.length);
console.log(day3);

for (const locatorElement of day3) {
        const value = await locatorElement.getAttribute('value');
 
        console.log(value);
        if (value?.includes('wednesday')) {
            await locatorElement.check();
        }
    
}


})