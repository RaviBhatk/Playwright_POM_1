import { test, expect } from '../fixtures/LoginFixture';

test('Login Test', async ({ loginPage, page }) => {

  await loginPage.gotoLoginPage();

  await loginPage.login('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/inventory.html/);

});