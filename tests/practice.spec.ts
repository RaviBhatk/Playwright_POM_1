import{test,expect} from '@playwright/test';

test('Login test', async ({ page }) => {

    await page.goto('https://www.playwrightautomation.com/practice.html');
    await page.getByTestId('pp-nav-module-tables').click();

})

test('Find India row', async ({ page }) => {

    await page.goto('https://www.playwrightautomation.com/practice.html#section-table-static');

    const row = page.getByTestId('static-cell-3-1')
    await expect(row).toBeVisible();


    const indiaRow = page.getByRole('row').filter({has: page.getByRole('cell', { name: 'Shooting', exact: true })});
    await expect(indiaRow.getByRole('cell').nth(5)).toHaveText('9');

});


test('File upload', async ({ page }) => {

    await page.goto('https://www.playwrightautomation.com/practice.html#section-upload-standard');

    const fileInput = page.getByTestId('upload-single');
    await fileInput.setInputFiles('C:\\Users\\Ravikumar.k2\\Downloads\\Playwright training plan_ 4 weeks.html');
    await expect(page.getByText('Playwright training plan_ 4 weeks.html')).toBeVisible();

});