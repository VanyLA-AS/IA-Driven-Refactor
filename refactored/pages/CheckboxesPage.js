class CheckboxesPage {
  constructor(page) {
    this.page = page;
    this.checkbox1 = page.locator('#checkboxes input:nth-child(1)');
    this.checkbox2 = page.locator('#checkboxes input:nth-child(3)');
    this.allCheckboxes = page.locator('#checkboxes input[type="checkbox"]');
  }

  async navigate() {
    await this.page.goto('/checkboxes');
  }

  async toggleCheckbox(index) {
    const checkbox = this.allCheckboxes.nth(index);
    if (await checkbox.isChecked()) {
      await checkbox.uncheck();
    } else {
      await checkbox.check();
    }
  }

  async checkAll() {
    const count = await this.allCheckboxes.count();
    for (let i = 0; i < count; i++) {
      await this.allCheckboxes.nth(i).check();
    }
  }

  async getCheckboxCount() {
    return this.allCheckboxes.count();
  }
}

module.exports = { CheckboxesPage };
