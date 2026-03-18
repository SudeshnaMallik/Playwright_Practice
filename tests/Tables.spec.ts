import { test, expect, Locator } from '@playwright/test';
import { constants } from 'node:buffer';

test ('Tables', async({page})=>{
    test.setTimeout(10000);

await page.goto("https://testautomationpractice.blogspot.com/");

//rows
const row= await page.locator("#productTable tbody tr");
console.log(row);
expect(await row.count()).toBe(5);


//Columns
const columns= await page.locator(".table-container thead th");
console.log(columns);
expect(await columns.count()).toBe(4);

//SelectedRows
/*
const matchedRows= row.filter({

    has: page.locator('td'),
    hasText: "Laptop"

})
   

matchedRows.locator('input').check();
await page.waitForTimeout(3000);
*/

await selectProduct(row,page,"Wireless Earbuds");
await selectProduct(row,page,"Smartphone");
await selectProduct(row,page,"Tablet");

})



async function selectProduct(rows:any, page: any, name:any) {
    {
    
    //selectRows
    const matchedRows= rows.filter({

    has: page.locator('td'),
    hasText: name
    })

matchedRows.locator('input').check();
//await page.waitForTimeout(3000);

    }
}


test('get row and column count', async ({ page }) => {

  await page.goto('https://example.com');

  const rows = page.locator('#productTable tbody tr');
  const columns = page.locator('.table-container thead th');

  console.log('Rows count:', await rows.count());
  console.log('Columns count:', await columns.count());
});


//Print All Table Data
test.only('print table data', async ({ page }) => {

  const rows = page.locator('#productTable tbody tr');
  const rowCount = await rows.count();

  for (let i = 0; i < rowCount; i++) {

    const cells = rows.nth(i).locator('td');
    const cellCount = await cells.count();

    for (let j = 0; j < cellCount; j++) {
      console.log(await cells.nth(j).textContent());
    }
  }
});