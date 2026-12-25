import { test, expect } from '@playwright/test';

test('Visual comparison', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await expect(page).toHaveScreenshot('login-page.png');
});



test('iframes, new tabs, dialogs, file downloads', async ({ page }) => {

    const frame = page.frameLocator('iframe[name="my-frame"]');
    await frame.getByLabel('Username').fill('Ravi');
    await frame.getByText('Submit').click();

    const newPagePromise = page.context().waitForEvent('page');
    await page.getByText('Open new tab').click();
    const newPage = await newPagePromise;
    await newPage.waitForLoadState();
    console.log(await newPage.title());

    
    page.on('dialog', async dialog => {console.log(dialog.message());
    await dialog.accept();
    });
    await page.getByText('Click me').click();








});