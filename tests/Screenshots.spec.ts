
import { test, expect } from '@playwright/test';

test('Screenshots', async({page})=>{
    test.setTimeout(8000);

//Screenshotfor saucedemo
await page.goto("https://www.saucedemo.com/");

await page.screenshot({path: 'screenshot_sauceDemo.png'});
console.log("Screenshot is taken and saved as screenshot.png");

})



test('capture Screenshot for Flipkart', async({page})=>{

//Screenshotfor Flipkart
await page.goto("https://www.flipkart.com/");

await page.screenshot({path: 'screenshot_Flipkart.png'});
console.log("Screenshot is taken and saved as screenshot.png");

})




test('capture screenshot for Full Page', async({page})=>{

//screenshot for Full Page
await page.goto("https://playwright.dev/docs/screenshots");
await page.screenshot({ path: 'screenshot_FullPage.png', fullPage: true });
console.log("Screenshot of full page is taken and saved as screenshot_FullPage.png");



})




test('capture screenshot for Particular Element', async({page})=>{

await page.goto("https://playwright.dev/docs/screenshots");
//screenshot for Particular Element
await page.locator("//h1[text()='Screenshots']").screenshot({ path: 'Element_screenshot.png'});
console.log("Screenshot of particular Element is taken and saved as Element_screenshot.png");
})





test('capture screenshot of particular timestamp', async({page})=>{

//Screenshotfor Flipkart
await page.goto("https://www.flipkart.com/");

await page.screenshot({path: 'TestData/Screenshotscreenshot_Flipkart.png'});
//await page.screenshot({path: `TestData/Screenshot/Flipkart1-${Date.now()}.png`, fullPage: true});
console.log("Screenshot of particular timestamp is taken and saved as Flipkart1.png");
await page.waitForTimeout(3000)
await page.locator('//div[@class="Kxl7wj Tpa2jm"]').screenshot({ path: 'TestData/Screenshot/screenshot3.png' })

await expect(page).toHaveScreenshot('screenshot3.png');

//await page.pause();

})

test('capture screenshot for Custom Page', async({page})=>{
//screenshot for custom page

await page.goto("https://playwright.dev/docs/screenshots");
await page.screenshot({ path: 'ScreenshotCustomPage.png', clip: { x: 0, y: 0, width: 800, height: 600 } });
console.log("Screenshot of full page is taken and saved as ScreenshotCustomPage.png");

})


test('Capture screenshot and check', async ({page}) => {
  await page.goto('https://playwright.dev/docs/screenshots/');
 await page.locator('h1:has-text("Screenshots")').screenshot({ path: 'screenshot.png' });
 await page.screenshot({path:`Screenshot/amazon1-${Date.now()}.png`, fullPage: true});
  console.log('Screenshot captured successfully');
 await expect(page).toHaveScreenshot();

})