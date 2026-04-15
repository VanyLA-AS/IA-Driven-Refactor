// Refactored Test: Add/Remove Elements — Page Object Model
const { test, expect } = require('@playwright/test');
const { AddRemoveElementsPage } = require('../pages/AddRemoveElementsPage');

test.describe('Add/Remove Elements Page', () => {
  let addRemovePage;

  test.beforeEach(async ({ page }) => {
    addRemovePage = new AddRemoveElementsPage(page);
    await addRemovePage.navigate();
  });

  test('should add elements and verify count', async () => {
    await addRemovePage.addElements(3);

    await expect(addRemovePage.deleteButtons).toHaveCount(3);
  });

  test('should add and then remove elements', async () => {
    await addRemovePage.addElements(2);
    await expect(addRemovePage.deleteButtons).toHaveCount(2);

    await addRemovePage.removeFirstElement();
    await expect(addRemovePage.deleteButtons).toHaveCount(1);

    await addRemovePage.removeFirstElement();
    await expect(addRemovePage.deleteButtons).toHaveCount(0);
  });
});
