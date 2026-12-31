const { expect } = require('@playwright/test');

class HomePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    // Locators
    this.searchInput = page.locator('input#q');
    this.searchButton = page.locator('.search-box__button--1oH7, button:has-text("SEARCH")');
  }

  async goto() {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(this.page).toHaveURL(/daraz\.pk/);
    await expect(this.searchInput).toBeVisible();
  }

  async searchProduct(keyword) {
    await this.searchInput.fill(keyword);
    await this.searchInput.press('Enter');
    await this.page.waitForLoadState('domcontentloaded');
  }
}

module.exports = { HomePage };