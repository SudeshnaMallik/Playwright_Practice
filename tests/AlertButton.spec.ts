/*

import {test, Locator, expect} from '@playwright/test';

test('Alert Button task', async({page})=>{
 
test.setTimeout(8000);

await page.goto("https://testautomationpractice.blogspot.com/");


page.on('dialog', async dialog => {

    expect(dialog.message()).toContain("I am an alert box!");
    await dialog.accept();
});

await page.locator('#alertBtn').click();

//await page.getByRole('button').click();

//Confirmation Alert
//Press a button!



})
/*
import { test, expect } from "@playwright/test"
 
 
test.describe("Handling Alerts", async () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://testautomationpractice.blogspot.com/')
    })
 
test('Handle simple-Alerts', async ({ page }) => {
  page.once('dialog', async dialog => {
    console.log(dialog.message());
    await dialog.accept();
  });
 
  await page.locator('#alertBtn').click();
 
})
test('Handle confirmation-Alerts', async ({ page }) => {
  page.once('dialog', async dialog => {
    console.log(dialog.message());
    await dialog.accept(); // click OK
  });
 
  await page.locator('#confirmBtn').click();
 
})
 
test('Handle Prompt-Alerts', async ({ page }) => {
  page.once('dialog', async dialog => {
    console.log(dialog.message());
    await dialog.accept('Maruthi');
  });
 
  await page.locator('#promptBtn').click();
 
});
})
 
*/

import{test,expect,Locator} from '@playwright/test'
 
test('alerts', async({page})=>{
        await page.goto("https://testautomationpractice.blogspot.com/");
 
        //enable the alert
       
//         page.on('dialog', async dialog => {
//             expect (dialog.message()).toContain('I am an alert');
//             await dialog.accept();
 
//         });
// await page.locator('#alertBtn').click();
 
// await page.waitForTimeout(5000);
 
//confirmation alert
 
page.on('dialog', async dialog =>{
 
    expect (dialog.message()).toContain('Press a button!');
    await page.waitForTimeout(3000);
    await dialog.accept();
 
 
});
await page.locator('//*[@id="confirmBtn"]').click();
await page.waitForTimeout(10000);
 
//prompt alert
page.on('dialog', async dialog =>{
 
expect(dialog.message()).toContain('Please enter your name: ');
expect(dialog.defaultValue()).toContain('Harry Potter');
await page.waitForTimeout(10000);
await dialog.accept('test');
 
 
 
 
 
});
 
 
 
 
})
 