// Refactored Test: Checkboxes — Page Object Model
const { test, expect } = require('@playwright/test');
const { CheckboxesPage } = require('../pages/CheckboxesPage');

test.describe('Checkboxes Page', () => {
  let checkboxesPage;

  test.beforeEach(async ({ page }) => {
    checkboxesPage = new CheckboxesPage(page);
    await checkboxesPage.navigate();
  });

  test('should toggle checkboxes', async () => {
    await expect(checkboxesPage.checkbox1).not.toBeChecked();
    await expect(checkboxesPage.checkbox2).toBeChecked();

    await checkboxesPage.checkbox1.check();
    await checkboxesPage.checkbox2.uncheck();

    await expect(checkboxesPage.checkbox1).toBeChecked();
    await expect(checkboxesPage.checkbox2).not.toBeChecked();
  });

  test('should check all checkboxes', async () => {
    await checkboxesPage.checkAll();

    const count = await checkboxesPage.getCheckboxCount();
    for (let i = 0; i < count; i++) {
      await expect(checkboxesPage.allCheckboxes.nth(i)).toBeChecked();
    }
  });
});
