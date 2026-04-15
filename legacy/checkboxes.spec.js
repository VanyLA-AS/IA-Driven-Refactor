// Legacy Test: Checkboxes
// Fragile script with hardcoded selectors and no Page Object Model

const { test, expect } = require('@playwright/test');

test('should toggle checkboxes', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');

  // Hardcoded selectors using nth-child — very fragile
  const checkbox1 = page.locator('#checkboxes input:nth-child(1)');
  const checkbox2 = page.locator('#checkboxes input:nth-child(3)');

  // Verify initial state
  await expect(checkbox1).not.toBeChecked();
  await expect(checkbox2).toBeChecked();

  // Toggle both
  await checkbox1.check();
  await checkbox2.uncheck();

  // Verify toggled state
  await expect(checkbox1).toBeChecked();
  await expect(checkbox2).not.toBeChecked();
});

test('should check all checkboxes', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');

  const checkboxes = page.locator('#checkboxes input[type="checkbox"]');
  const count = await checkboxes.count();

  for (let i = 0; i < count; i++) {
    await checkboxes.nth(i).check();
  }

  for (let i = 0; i < count; i++) {
    await expect(checkboxes.nth(i)).toBeChecked();
  }
});
