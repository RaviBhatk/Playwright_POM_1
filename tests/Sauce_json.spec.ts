import {test} from '@playwright/test';
import testData from '../test-data/testdata.json';

for (const data of testData) {

  test(`Login test - ${data.username}`, async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill(data.username);
    await page.locator('#password').fill(data.password);

    await page.locator('#login-button').click();

  });
}