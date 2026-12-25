import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

test('Login test', async ({ page }) => {

  await page.goto(process.env.BASE_URL!);

  await page.locator('#user-name').fill(process.env.USERNAME!);

  await page.locator('#password').fill(process.env.PASSWORD!);

  await page.locator('#login-button').click();

});