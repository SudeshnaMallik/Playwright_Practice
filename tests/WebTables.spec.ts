import { test, expect, Page, Locator } from '@playwright/test';

test('Web table extraction with pagination - TypeScript', async ({ page }: { page: Page }) => {

  await page.goto('https://testautomationpractice.blogspot.com/');

  // Table locator
  const table: Locator = page.locator('#productTable');

  // Count columns
  const columns: number = await table.locator('.table-container thead th th').count();
  console.log(`Total Columns: ${columns}`);

  // Count rows
  const rows: number = await table.locator('#productTable tbody tr').count();
  console.log(`Rows in Current Page: ${rows}`);

  // Extract table data
  for (let i = 0; i < rows; i++) {

    let rowData: string[] = [];

    for (let j = 0; j < columns; j++) {

      const cellValue = await table
        .locator(`#productTable tbody tr td`)
        .textContent();
//tbody tr:nth-child(${i + 1}) td:nth-child(${j + 1})
      rowData.push(cellValue?.trim() || '');
    }

    console.log(rowData);
  }

  // Validate specific cell value
  const firstCell: string | null = await table
    .locator('#productTable tbody tr td')
    .textContent();

  await expect(firstCell).toContain('Product');

});