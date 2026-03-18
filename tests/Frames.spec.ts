import { Expect, test, Locator } from "@playwright/test";
 
//frames
 
    test('Frames', async({page})  => {
 
        test.setTimeout(20000);
 
 
        await page.goto("https://ui.vision/demo/webtest/frames/");
 
        await page.waitForTimeout(5000);
        
        /*
        //approach 1using frame()
        const frame1 = await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'});
        frame1?.locator("//input[@name = 'mytext1']").fill("Sudeshna");
        */

        await page.waitForTimeout(3000);

        //Frame locators
        await page.frameLocator('frame[src="frame_1.html"]').locator("//input[@name = 'mytext1']").fill("text");

    })

    
    test.only('Nested Frames', async({page})  => {
 
        test.setTimeout(20000);
 
 
        await page.goto("https://ui.vision/demo/webtest/frames/");
 
        await page.waitForTimeout(5000);
        
            
        // //frames 3
        // const frame3 = await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3.html'});
        // frame3?.locator("//input[@name = 'mytext3']").fill("Mallik");

        // //nested frames//div[@data-answer-value = "Web Testing"]
        // const childframes = await frame3?.childFrames();
        // console.log(childframes);
        // await childframes?.[0]?.locator('').check();
 
        // await page.waitForTimeout(10000);

        await page.frameLocator("//frame[@src='frame_3.html']").frameLocator('//iframe[@src="https://docs.google.com/forms/d/1yfUq-GO9BEssafd6TvHhf0D6QLDVG3q5InwNE2FFFFQ/viewform?embedded=true"]').locator('//div[@data-answer-value = "Web Testing"]').check()



    })

    