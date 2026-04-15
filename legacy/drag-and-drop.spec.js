// Legacy Test: Drag and Drop
// Fragile script with hardcoded selectors and no Page Object Model

const { test, expect } = require('@playwright/test');

test('should drag element A to element B position', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/drag_and_drop');

  // Hardcoded selectors
  const columnA = page.locator('#column-a');
  const columnB = page.locator('#column-b');

  // Verify initial state
  await expect(columnA.locator('header')).toHaveText('A');
  await expect(columnB.locator('header')).toHaveText('B');

  // Perform drag and drop
  await columnA.dragTo(columnB);

  // Verify swapped state
  await expect(columnA.locator('header')).toHaveText('B');
  await expect(columnB.locator('header')).toHaveText('A');
});
