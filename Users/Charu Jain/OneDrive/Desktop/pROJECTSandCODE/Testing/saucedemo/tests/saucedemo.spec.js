const { test, expect } = require('@playwright/test');
const { LoginPage } = require('./pages/LoginPage');

test('Complete SauceDemo Flow', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  const loginPage = new LoginPage(page);

  await loginPage.login('standard_user', 'secret_sauce');

  await expect(page.locator('.title')).toHaveText('Products');

  await page.click('#add-to-cart-sauce-labs-backpack');

  await page.click('.shopping_cart_link');

  await expect(page.locator('.inventory_item_name'))
    .toContainText('Sauce Labs Backpack');

  await page.click('#checkout');

  await page.fill('#first-name', 'Charu');
  await page.fill('#last-name', 'Jain');
  await page.fill('#postal-code', '281001');

  await page.click('#continue');
  await page.click('#finish');

  await expect(page.locator('.complete-header'))
    .toHaveText('Thank you for your order!');

  await page.screenshot({
    path: 'success.png',
    fullPage: true
  });

});