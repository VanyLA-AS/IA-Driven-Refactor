// Refactored Test: Form Authentication (Login) — Page Object Model
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test.describe('Login Page', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  test('should login with valid credentials and then logout', async () => {
    await loginPage.login('tomsmith', 'SuperSecretPassword!');

    await expect(loginPage.flashMessage).toContainText('You logged into a secure area!');
    await expect(loginPage.subheader).toHaveText('Welcome to the Secure Area. When you are done click logout below.');

    await loginPage.logout();

    await expect(loginPage.flashMessage).toContainText('You logged out of the secure area!');
  });

  test('should show error with invalid username', async () => {
    await loginPage.login('wronguser', 'SuperSecretPassword!');

    await expect(loginPage.flashMessage).toContainText('Your username is invalid!');
  });

  test('should show error with invalid password', async () => {
    await loginPage.login('tomsmith', 'wrongpassword');

    await expect(loginPage.flashMessage).toContainText('Your password is invalid!');
  });
});
