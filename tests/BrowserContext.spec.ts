import {Browser,Page, BrowserContext,test, expect, chromium } from '@playwright/test';

//Perform Mouse Hover on the specified element
test('Assertions', async({page})=>{
    test.setTimeout(150000);

//launch the browser Instance

const browser = await chromium.launch({headless: false});

// Create a new incognito browser context
const browserContext1: BrowserContext= await browser.newContext();
const page1: Page = await browserContext1.newPage();

await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");

    const email1 = page1.locator("#input-email");
    const password1 = page1.locator("#input-password");
    const Login1 =  page1.locator("[value='Login']");

    await email1.fill("sudeshna.mallik@soais.com");
    await password1.fill('SMallik@123');
     await Login1.click();



     //BrowserContext2
     // Create a new incognito browser context
const browserContext2: BrowserContext= await browser.newContext();
const page2: Page = await browserContext1.newPage();

await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");

    const email2 = page1.locator("#input-email");
    const password2 = page1.locator("#input-password");
    const Login2 =  page1.locator("[value='Login']");

    await email2.fill("sudeshna.mallik@soais.com");
    await password2.fill('SMallik@123');
     await Login2.click();


    await browserContext1.close();
    await browserContext2.close();

    await browser.close();
})