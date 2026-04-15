// Refactored Test: Drag and Drop — Page Object Model
const { test, expect } = require('@playwright/test');
const { DragAndDropPage } = require('../pages/DragAndDropPage');

test.describe('Drag and Drop Page', () => {
  let dragAndDropPage;

  test.beforeEach(async ({ page }) => {
    dragAndDropPage = new DragAndDropPage(page);
    await dragAndDropPage.navigate();
  });

  test('should drag element A to element B position', async () => {
    await expect(dragAndDropPage.columnAHeader).toHaveText('A');
    await expect(dragAndDropPage.columnBHeader).toHaveText('B');

    await dragAndDropPage.dragAToB();

    await expect(dragAndDropPage.columnAHeader).toHaveText('B');
    await expect(dragAndDropPage.columnBHeader).toHaveText('A');
  });
});
