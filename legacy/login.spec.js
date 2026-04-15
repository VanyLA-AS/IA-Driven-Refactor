// Legacy Test: Form Authentication (Login)
// Fragile script with hardcoded selectors and no Page Object Model

const { test, expect } = require('@playwright/test');

test('should login with valid credentials and then logout', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');

  // Hardcoded selectors — fragile
  await page.locator('#username').fill('tomsmith');
  await page.locator('#password').fill('SuperSecretPassword!');
  await page.locator('button[type="submit"]').click();

  // Validate successful login
  await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
  await expect(page.locator('.subheader')).toHaveText('Welcome to the Secure Area. When you are done click logout below.');

  // Logout
  await page.locator('a[href="/logout"]').click();

  // Validate successful logout
  await expect(page.locator('#flash')).toContainText('You logged out of the secure area!');
});

test('should show error with invalid username', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');

  await page.locator('#username').fill('wronguser');
  await page.locator('#password').fill('SuperSecretPassword!');
  await page.locator('button[type="submit"]').click();

  await expect(page.locator('#flash')).toContainText('Your username is invalid!');
});

test('should show error with invalid password', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');

  await page.locator('#username').fill('tomsmith');
  await page.locator('#password').fill('wrongpassword');
  await page.locator('button[type="submit"]').click();

  await expect(page.locator('#flash')).toContainText('Your password is invalid!');
});
