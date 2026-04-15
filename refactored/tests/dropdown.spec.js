// Refactored Test: Dropdown — Page Object Model
const { test, expect } = require('@playwright/test');
const { DropdownPage } = require('../pages/DropdownPage');

test.describe('Dropdown Page', () => {
  let dropdownPage;

  test.beforeEach(async ({ page }) => {
    dropdownPage = new DropdownPage(page);
    await dropdownPage.navigate();
  });

  test('should select Option 1 from dropdown', async () => {
    await dropdownPage.selectOption('1');

    await expect(dropdownPage.dropdown).toHaveValue('1');
  });

  test('should select Option 2 from dropdown', async () => {
    await dropdownPage.selectOption('2');

    await expect(dropdownPage.dropdown).toHaveValue('2');
  });

  test('should have Please select an option as default', async () => {
    const defaultOption = await dropdownPage.getDefaultSelectedOption();
    await expect(defaultOption).toHaveText('Please select an option');
  });
});
