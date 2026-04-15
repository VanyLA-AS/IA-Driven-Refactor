// Legacy Test: Add/Remove Elements
// Fragile script with hardcoded selectors and no Page Object Model

const { test, expect } = require('@playwright/test');

test('should add elements and verify count', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/add_remove_elements/');

  // Hardcoded selector
  const addButton = page.locator('button[onclick="addElement()"]');

  // Add 3 elements
  await addButton.click();
  await addButton.click();
  await addButton.click();

  // Verify 3 delete buttons appear
  const deleteButtons = page.locator('.added-manually');
  await expect(deleteButtons).toHaveCount(3);
});

test('should add and then remove elements', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/add_remove_elements/');

  const addButton = page.locator('button[onclick="addElement()"]');

  // Add 2 elements
  await addButton.click();
  await addButton.click();

  const deleteButtons = page.locator('.added-manually');
  await expect(deleteButtons).toHaveCount(2);

  // Remove first element
  await deleteButtons.first().click();
  await expect(page.locator('.added-manually')).toHaveCount(1);

  // Remove last element
  await page.locator('.added-manually').first().click();
  await expect(page.locator('.added-manually')).toHaveCount(0);
});
