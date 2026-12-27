
import { test, expect } from '@playwright/test';

const BASE_URL = 'https://www.saucedemo.com/';
const PASSWORD = 'secret_sauce';

test.describe('SauceDemo Login Tests', () => {

  test('AUTO001 - Standard user should login successfully', async ({ page }) => {
    await page.goto(BASE_URL);

    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill(PASSWORD);
    await page.locator('[data-test="login-button"]').click();

    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('AUTO002 - Locked out user should not login', async ({ page }) => {
    await page.goto(BASE_URL);

    await page.locator('[data-test="username"]').fill('locked_out_user');
    await page.locator('[data-test="password"]').fill(PASSWORD);
    await page.locator('[data-test="login-button"]').click();

    await expect(page.locator('[data-test="error"]'))
      .toContainText('Sorry, this user has been locked out.');
  });

  test('AUTO003 - Invalid password should show an error', async ({ page }) => {
    await page.goto(BASE_URL);

    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('wrong_password');
    await page.locator('[data-test="login-button"]').click();

    await expect(page.locator('[data-test="error"]'))
      .toContainText('Username and password do not match');
  });

});
