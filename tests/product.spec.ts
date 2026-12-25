import { test, expect } from '../fixtures/ProductFixture';

test('Add product to cart', async ({ page, addProduct }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.getByLabel('Username').fill('standard_user');
    await page.getByLabel('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await addProduct('Sauce Labs Backpack');

    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

});