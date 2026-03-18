import {test} from '@playwright/test';

test('FileUpload', async({page})=>{
 
    test.setTimeout(8000);

await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php");

await page.waitForTimeout(3000);

await page.locator('#filesToUpload').setInputFiles("C:/Users/SOAIS/Downloads/Get_Started_With_Smallpdf.pdf");
await page.locator('#filesToUpload').setInputFiles(["C:/Users/SOAIS/Downloads/Get_Started_With_Smallpdf.pdf",
                                                   "C:/Users/SOAIS/Downloads/Get_Started_With_Smallpdf - Copy.pdf"]);


//await page.waitForTimeout(8000);

})