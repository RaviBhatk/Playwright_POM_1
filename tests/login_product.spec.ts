import { LoginPage } from '../pages/LoginPage';
import { test, expect } from '../fixtures/ProductFixture';

test('Login Test', async ({ page }) => {

  const login = new LoginPage(page);

  await login.gotoLoginPage();

  await login.login('standard_user', 'secret_sauce');

  await login.verifyLoginSuccess();

});



test('Add product to cart', async ({ page, addProduct }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.getByLabel('Username').fill('standard_user');
    await page.getByLabel('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await addProduct('Sauce Labs Backpack');

    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

});