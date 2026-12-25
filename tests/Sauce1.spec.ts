import {test,expect} from '@playwright/test';

test('Sauce Demo', async({page}) => {
    await page.goto('https://www.saucedemo.com/');
    await expect(page).toHaveTitle(/Swag Labs/);
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory.html/);
    await page.getByRole('button', { name: 'Add to Cart' }).nth(2).click();

    console.log(page.url());
    console.log(await page.title());
});

