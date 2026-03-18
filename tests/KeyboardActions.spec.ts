
import { test, expect, Locator } from '@playwright/test';

test('KeyboardActions', async({page})=>{
    test.setTimeout(8000);

await page.goto("https://gotranscript.com/text-compare");
await page.waitForURL("https://gotranscript.com/text-compare");

const sampleText= "Playwright Automation";

//await page.locator("//textarea[@name ='text1']").fill(sampleText);

const source = "//textarea[@name ='text1']";
const target = "//textarea[@name ='text2']";
await page.waitForSelector(source);
await page.waitForSelector(target);
await page.fill(source,sampleText);

//Copying the text from Source
await page.focus(source);
await page.keyboard.press("Control+A");    //Control+A - to select the text
await page.keyboard.press("Control+C");   //Control+C - to copy the text

//Pasting the copied text to target
await page.focus(target);
await page.keyboard.press("Control+V");  //Control+V - to paste the text

//storing the value of target
const targetValue = await page.inputValue(target);
//comparing the targettext with sample text
expect(targetValue).toBe(sampleText);

//tab
await page.keyboard.down("Tab");
await page.keyboard.up("Tab");



})

test.only('KeyboardActions_Assertions', async({page})=>{
    test.setTimeout(15000);

await page.goto("https://gotranscript.com/text-compare");
await page.waitForURL("https://gotranscript.com/text-compare");
//
await page.locator("//textarea[@name ='text1']").fill("Playwright Automation");
await page.waitForTimeout(3000);

//Backspace/Delete to clear text.
await page.keyboard.press("Backspace"); 

await page.keyboard.press("Control+A"); 
await page.keyboard.press("Delete");

//tab
await page.keyboard.down("Tab");
await page.keyboard.up("Tab");



})