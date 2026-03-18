import { Expect, test } from "@playwright/test";

test('RadioBtn', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");


    await page.waitForTimeout(3000);


    const RadioButton = await page.locator('//input[@id="female"]');
    const RadioButtonEnables = page.locator('RadioButton').isVisible();
    console.log(RadioButtonEnables);

    if (await RadioButton.isVisible()) {
        console.log("RadioButton is available");
        await RadioButton.click();
    }
    else {
        console.log("radiobutton is not available");

    }

    //storing values in array for radio buttons

    const radiobutton2 = [

        '//input[@id="female"]',
        '//input[@id="male"]'

    ]

    for (const RadioButton of radiobutton2) {
        //await page.locator(RadioButton).click();
        await page.locator(RadioButton).check();

    }

})