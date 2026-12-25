import { test } from '@playwright/test';
import { readCSV } from '../utils/csvReader';


const testData = readCSV('test-data/testdata.csv');

for (const data of testData) {

  test(`Login test for ${data.username}`, async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill(data.username);
    await page.locator('#password').fill(data.password);

    await page.locator('#login-button').click();

  });
}

 