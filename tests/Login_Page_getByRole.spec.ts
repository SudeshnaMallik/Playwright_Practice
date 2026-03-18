
import { test, expect } from '@playwright/test';

test.only('page load', async({page})=>{
    test.setTimeout(8000);

await page.goto("https://www.saucedemo.com/");

await page.getByRole('button',{name:'Login'}).click();


})