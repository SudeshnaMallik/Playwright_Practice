
import { test, expect } from '@playwright/test';

//Perform Mouse Hover on the specified element
test('Mouse Hover', async({page})=>{
    test.setTimeout(10000);

await page.goto("https://vinothqaacademy.com/mouse-event/");

const download = await page.locator("//a[text() ='About Me']").nth(1);
//const download2 = await page.locator("//a[text() ='About Me']").first();

//mousehover
await download.hover();


})



// Perform Right Click (Context Menu) and verify the context menu appears.

test('right click', async({page})=>{
    test.setTimeout(8000);

await page.goto("https://vinothqaacademy.com/mouse-event/");

const rightClick = await page.locator("//button[text() ='Right Click Me']");

//mouserightclick
await rightClick.click({button: 'right'});

const rightclickstatus = await page.locator("#rightStatus").textContent();
await expect(rightclickstatus).toBe("Menu opened ")

/*
//checking 'Copy' is present or not after rightclick

const copy = "//button[text() ='Copy']";
await page.waitForSelector(copy);

if(await page.locator(copy).isVisible()){

    console.log("Copy Option  found");
    await expect(page.locator(copy)).toBeVisible();
    page.locator(copy).click();
    //after clicking the 'copy' verifyingthe status as Copy
    const rightclickstatus = await page.locator("#rightStatus").textContent();
    await expect(rightclickstatus).toBe("Selected: Copy")


}
else{
    console.log("Copy Option not found");
}
*/

})




//Perform Drag and Drop operation between elements.
test.only('Mouse Drag', async({page})=>{
    test.setTimeout(8000);

await page.goto("https://vinothqaacademy.com/mouse-event/");

const drag = await page.locator("//div[text()='Drag Me']");
const drop = await page.locator("//div[text()='Drop Here']");
await drag.dragTo(drop);

//Assertions
//span[text()='Dropped Successfully ']
const dragstatus = await page.locator("//span[text()='Dropped Successfully ']").textContent();
   await expect(dragstatus).toContain("Dropped Successfully ");
})





// Perform Double Click on the element and validate the result.
//double click
 
test('doubleclick', async({page})  => {
 
    await page.goto("https://vinothqaacademy.com/mouse-event/");
    await page.waitForTimeout(8000);

    const doubleclick = await page.locator("#doubleBtn");
    //double click
    await doubleclick.dblclick();
    //Assertion
   const doubleclickstatus = await page.locator("#doubleStatus").textContent();
   await expect(doubleclickstatus).toContain("Double Click Detected");

})


