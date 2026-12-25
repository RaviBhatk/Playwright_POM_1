import{test,expect} from '@playwright/test';

test('Modules', async ({ page }) => {

    await page.goto('https://www.playwrightautomation.com/practice.html');
    await page.getByPlaceholder('Enter Your Name').fill('ABC');
    await page.getByPlaceholder('Enter Your Email').fill('abc@example.com');
    await page.getByTestId('input-address').fill('123 Main St');
    await page.getByRole('radio', { name: 'Female' }).check();
    await expect(page.locator('input[name="gender"]')).toHaveCount(3);

    await page.getByRole('button', { name: 'submit' }).click();
    
    // await page.getByRole('button', { name: 'student' }).click();
    // await page.getByRole('button', { name: 'Log out' }).click();

    await page.getByRole('button', { name: 'student' }).filter({ hasButton: page.getByRole('button', { name: 'Log out' }) }).click();


})

test('Modules2', async ({ page }) => {

    await page.goto('https://www.playwrightautomation.com/practice.html');
    await page.getByRole('checkbox', { name: 'Sunday' }).click();
    await page.getByRole('checkbox', { name: 'Friday' }).click();

    await page.getByTestId('toggle-notifications').check();
    await expect(page.getByTestId('toggle-notifications')).toBeChecked();

    await page.getByTestId('multiselect-colors').selectOption(['zara','nike','puma']);

    await page.getByRole('button', { name: 'Delivery Estimate' }).hover();
    await expect(page.getByRole('button', { name: 'Delivery Estimate' })).toBeVisible();

    await expect(page.getByTestId('btn-toggle-checkbox-2')).toBeVisible();
    await expect(page.getByTestId('ajax-input-2')).toBeHidden();

})
