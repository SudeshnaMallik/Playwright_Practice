import { test, expect } from '@playwright/test';

//Perform Mouse Hover on the specified element
test('Date Picker', async({page})=>{
    //test.setTimeout(20000);

await page.goto("https://testautomationpractice.blogspot.com/");
await page.waitForTimeout(3000);

await page.locator('#datepicker').click();

const year = '2027';
const month = 'May';
const date = '10';

while(true){
const currentMonth = await page.locator('.ui-datepicker-month').textContent();
const currentYear = await page.locator('.ui-datepicker-year').textContent();

if(currentMonth == month && currentYear == year){
    break;

}

await page.locator("//span[text()='Next']").click();
}


const multipleLocators = await page.$$("//a[@class='ui-state-default']");

for(const locatorElement of multipleLocators){
    const value = await locatorElement.textContent();
    console.log(value);

    if(value?.includes(date)){

        await locatorElement.click();

        await page.waitForTimeout(3000);
      

    }
}

})