
import { test, expect, Locator } from '@playwright/test';

test ('Registration', async({page})=>{
    test.setTimeout(8000);

await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");


//ID Locator
const firstname = page.locator('#input-firstname');
const lastname = page.locator('#input-lastname');
firstname.fill("Sudeshna");
lastname.fill("Mallik");


const continuebtn= await page.click('#idvalue');


const firstname1 = page.locator('id=input-firstname');
const lastname2 = page.locator('id=input-lastname');
firstname1.fill("Sudeshna");
lastname2.fill("Mallik");

//Class Locator

const logo = page.locator('.img-responsive');
const logoExist =await logo.isEnabled();
console.log(logoExist);
expect(logoExist).toBeTruthy();

//const continue = page.locator('.btn btn-primary');

// Text Locator
const pageTitle: Locator = page.locator('text=Register Account');
expect(await pageTitle.isVisible()).toBeTruthy();
console.log(await pageTitle.isVisible());

//const continueBtn = page.locator('');

//CSS selectors
const email:Locator = page.locator('css=input#input-email');

await email.fill('abc.com')


//Xpaths
//relativeXpaths
//Example: //tagname[@id='idvalue'];
//Example://tagname[@id='idValue'and @placeholder = 'value']
 




})

test('counting the links in the website', async({page})=>{
await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");

const links= await page.$$('a');
})