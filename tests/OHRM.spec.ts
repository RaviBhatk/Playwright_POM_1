import {test, expect} from '@playwright/test';

// test.describe('OHRM', () => {

//     test('Login Successful', async({page}) => {
//     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

//     const username = page.getByPlaceholder('Username');
//     const password = page.getByPlaceholder('Password');
//     const loginButton = page.getByRole('button', { name: 'Login' });

//     await username.fill('Admin');
//     await password.fill('admin123');
//     await loginButton.click();

//     await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');

//     })

//     test('Login Fail', async({page}) => {
//     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

//     await page.getByPlaceholder('Username').fill('Adn');
//     await page.getByPlaceholder('Password').fill('123');
//     await page.getByRole('button').click();

//     const errorMessage = page.getByText('Invalid credentials');

//     await expect(errorMessage).toBeVisible();

//     })

//     test('Error for blank credentials', async({page}) => {
//     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

//     await page.getByPlaceholder('Username').fill('');
//     await page.getByPlaceholder('Password').fill('');
//     await page.getByRole('button').click();

//     const requiredMessage = page.getByText('Required').nth(0);

//     await expect(requiredMessage).toBeVisible();

//     })


// })

test('Admin', async({page}) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');  
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button').click();
    await page.getByRole('link', { name: 'Admin' }).click();
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers');  

    await page.getByPlaceholder('Search').hover();
    await page.keyboard.press('Enter')
    await page.getByPlaceholder('Search').check();
    

    await page.locator('//*[@id="app"]/div[1]/div[1]/aside/nav/div[2]/ul/li[6]/a').click()
    await page.locator('//*[@id="app"]/div[1]/div[2]/div[2]/div/div/div/div[2]/div[3]/div[3]/div/div[1]/div/div[1]/div/label/span/i').check()


   


});



