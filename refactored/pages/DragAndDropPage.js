class DragAndDropPage {
  constructor(page) {
    this.page = page;
    this.columnA = page.locator('#column-a');
    this.columnB = page.locator('#column-b');
    this.columnAHeader = this.columnA.locator('header');
    this.columnBHeader = this.columnB.locator('header');
  }

  async navigate() {
    await this.page.goto('/drag_and_drop');
  }

  async dragAToB() {
    await this.columnA.dragTo(this.columnB);
  }

  async getColumnAHeaderText() {
    return this.columnAHeader;
  }

  async getColumnBHeaderText() {
    return this.columnBHeader;
  }
}

module.exports = { DragAndDropPage };
