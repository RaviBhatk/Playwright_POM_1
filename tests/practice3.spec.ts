import { test, expect } from '@playwright/test';

test('Handle confirm dialog', async ({ page }) => {

  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

  page.once('dialog', async (dialog) => {
    console.log(dialog.message());

    expect(dialog.type()).toBe('confirm');

    await dialog.accept();
  });

  await page.getByRole('button', { name: 'Click for JS Confirm' }).click();

  await expect(page.locator('#result')).toHaveText('You clicked: Ok');

});