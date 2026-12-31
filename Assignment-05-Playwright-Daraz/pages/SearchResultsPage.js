const { expect } = require('@playwright/test');

class SearchResultsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    // Locators (Daraz UI updates hoti rehti hai, isliye flexible selectors use kiye hain)
    this.productCards = page.locator('[data-qa-locator="product-item"]');
    this.brandSectionCheckboxes = page.locator('div:has-text("Brand")').locator('..').locator('label.ant-checkbox-wrapper');
    this.minPriceInput = page.locator('input[placeholder="Min"]');
    this.maxPriceInput = page.locator('input[placeholder="Max"]');
    this.priceApplyButton = page.locator('button.ant-btn-primary, button:has(span[class*="right"])').filter({ has: page.locator('svg') }).first();
  }

  async verifySearchResultsLoaded(keyword) {
    await expect(this.page).toHaveURL(new RegExp(keyword, 'i'));
    await expect(this.productCards.first()).toBeVisible({ timeout: 20000 });
  }

  async applyFirstAvailableBrandFilter() {
    // Wait for brand filter checkboxes to appear and click the first one
    const firstBrand = this.page.locator('input.ant-checkbox-input').first();
    await firstBrand.waitFor({ state: 'attached', timeout: 15000 });
    await firstBrand.click({ force: true });
    await this.page.waitForTimeout(3000); // Wait for filtered results to refresh
  }

  async applyPriceFilter(minPrice, maxPrice) {
    await this.minPriceInput.fill(String(minPrice));
    await this.maxPriceInput.fill(String(maxPrice));

    // Daraz price filter submit button
    const applyBtn = this.maxPriceInput.locator('xpath=following-sibling::button').first();
    if (await applyBtn.isVisible()) {
      await applyBtn.click();
    } else {
      await this.maxPriceInput.press('Enter');
    }

    await this.page.waitForTimeout(3000); // Wait for price filter results
  }

  async getProductCount() {
    await this.productCards.first().waitFor({ state: 'visible', timeout: 15000 });
    const count = await this.productCards.count();
    return count;
  }

  async clickFirstProduct() {
    const firstProduct = this.productCards.first();
    await expect(firstProduct).toBeVisible();
    await firstProduct.click();
    await this.page.waitForLoadState('domcontentloaded');
  }
}

module.exports = { SearchResultsPage };