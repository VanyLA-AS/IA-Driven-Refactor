class AddRemoveElementsPage {
  constructor(page) {
    this.page = page;
    this.addButton = page.locator('button[onclick="addElement()"]');
    this.deleteButtons = page.locator('.added-manually');
  }

  async navigate() {
    await this.page.goto('/add_remove_elements/');
  }

  async addElement() {
    await this.addButton.click();
  }

  async addElements(count) {
    for (let i = 0; i < count; i++) {
      await this.addButton.click();
    }
  }

  async removeFirstElement() {
    await this.deleteButtons.first().click();
  }

  async getDeleteButtonCount() {
    return this.deleteButtons;
  }
}

module.exports = { AddRemoveElementsPage };
