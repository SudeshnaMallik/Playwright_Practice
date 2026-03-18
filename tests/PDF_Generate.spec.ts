
import { test, expect } from '@playwright/test';

test('Genarate PDF', async({page})=>{
//screenshot for custom page

await page.goto("https://www.flipkart.com/");
await page.pdf({path:`PDF_Generation/Flipkart.pdf`});
console.log("PDF Generated");

})
