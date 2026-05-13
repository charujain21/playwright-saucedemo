import { test, expect } from '@playwright/test';

test('Invalid Login', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', 'wronguser');
  await page.fill('#password', 'wrongpass');

  await page.click('#login-button');

  await expect(page.locator('[data-test="error"]'))
    .toContainText('Username and password do not match');
});