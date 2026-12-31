const { expect } = require('@playwright/test');

class ProductDetailsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    // Locators
    this.productTitle = page.locator('h1.pdp-mod-product-badge-title, h1').first();
    this.freeShippingBadge = page.getByText(/Free Shipping|Free Delivery/i).first();
  }

  async verifyProductPageLoaded() {
    await expect(this.page).toHaveURL(/products/i);
    await expect(this.productTitle).toBeVisible({ timeout: 20000 });
  }

  async verifyFreeShippingIfAvailable() {
    const isVisible = await this.freeShippingBadge.isVisible().catch(() => false);
    if (isVisible) {
      await expect(this.freeShippingBadge).toBeVisible();
      console.log('✅ Free Shipping is AVAILABLE for this product.');
      return true;
    } else {
      console.log('ℹ️ Free Shipping label is NOT displayed on this product.');
      return false;
    }
  }
}

module.exports = { ProductDetailsPage };