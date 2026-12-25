import { test, expect } from '@playwright/test';

test('Google title', async ({ page }) => {

  await page.goto('https://www.google.com/');

  // Expect the title to contain "Google"
  await expect(page).toHaveTitle(/Google/);

});

test('Google search box', async ({ page }) => {

  await page.goto('https://www.google.com/');

  // Enter text in Google search box
  await page.getByRole('combobox', { name: 'Search' }).fill('Playwright');

  // Press Enter
  await page.getByRole('combobox', { name: 'Search' }).press('Enter');

  // Expect search results page to contain "Playwright"
  await expect(page).toHaveTitle(/Playwright/);

});