import {test, expect} from '@playwright/test';

test('Swag Labs', async({page}) => { 
   await page.goto('https://www.saucedemo.com/')
   await expect(page).toHaveTitle(/Swag Labs/)
   await page.locator('#user-name').fill('standard_user')
   await page.locator('//*[@id="password"]').fill('secret_sauce')
   await page.getByRole('button', { name: 'Login' }).click()

   await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')

   const product = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Fleece Jacket' });
   // const product = page.getByRole('listitem').filter({ hasText: 'Sauce Labs Fleece Jacket' });
   await product.getByRole('button', { name: 'Add to cart' }).click();

   await page.locator('.product_sort_container').selectOption('za');



});

test('Add to Cart', async({page}) => {
    

  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="username"]').press('Tab');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="password"]').press('Enter');
  await expect(page).toHaveURL(/inventory.html/);


  const product = page.locator('[data-test="inventory-item-description"]').filter({ has: page.getByRole('heading', { name: 'Sauce Labs Bike Light' }) });
  await product.getByRole('button', { name: 'Add to cart' }).click();


});