// Legacy Test: Dropdown
// Fragile script with hardcoded selectors and no Page Object Model

const { test, expect } = require('@playwright/test');

test('should select Option 1 from dropdown', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dropdown');

  // Hardcoded selector
  await page.locator('#dropdown').selectOption('1');

  await expect(page.locator('#dropdown')).toHaveValue('1');
});

test('should select Option 2 from dropdown', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dropdown');

  await page.locator('#dropdown').selectOption('2');

  await expect(page.locator('#dropdown')).toHaveValue('2');
});

test('should have Please select an option as default', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dropdown');

  // Fragile: checking the default disabled option by its text
  const selected = page.locator('#dropdown option[selected]');
  await expect(selected).toHaveText('Please select an option');
});
