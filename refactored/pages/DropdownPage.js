class DropdownPage {
  constructor(page) {
    this.page = page;
    this.dropdown = page.locator('#dropdown');
    this.selectedOption = page.locator('#dropdown option[selected]');
  }

  async navigate() {
    await this.page.goto('/dropdown');
  }

  async selectOption(value) {
    await this.dropdown.selectOption(value);
  }

  async getSelectedValue() {
    return this.dropdown;
  }

  async getDefaultSelectedOption() {
    return this.selectedOption;
  }
}

module.exports = { DropdownPage };
