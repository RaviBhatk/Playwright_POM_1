import{test,expect} from '@playwright/test';

test('Login test', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await expect.soft(page).toHaveTitle('Wrong Title');
    
    await page.getByLabel('Username').fill('standard_user');
    await page.getByLabel('Password').fill('secret_sauce');
    await page.getByText('Login').click();

    await expect(page.locator('[data-test="error"]')).toBeHidden();
    await expect(page).toHaveURL(/inventory.html/);
    

    const products = page.getByText('Products');
    expect(await products.isVisible()).toBe(true);

    await expect(page.getByText('Products')).toHaveText('Products');

    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();

    await expect(page.getByRole('button', { name: 'Login' }),'Login button should be visible on the login page').toBeVisible();

})







