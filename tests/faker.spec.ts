import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('Generate unique user data', async ({ page }) => {

  const name = faker.person.fullName();
  const email = faker.internet.email();

  console.log(name);
  console.log(email);

  await page.goto('https://example.com');

});



//Genearting unique data for multiple adresses


test('Create user 1', async () => {
  const email = faker.internet.email();
  console.log(email);
});

test('Create user 2', async () => {
  const email = faker.internet.email();
  console.log(email);
});