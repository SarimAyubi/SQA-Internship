const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { SearchResultsPage } = require('../pages/SearchResultsPage');
const { ProductDetailsPage } = require('../pages/ProductDetailsPage');

test.describe('Daraz.pk E-Commerce Automation Suite', () => {
  test('Search electronics, apply filters, validate count, open product & check free shipping', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchResultsPage = new SearchResultsPage(page);
    const productDetailsPage = new ProductDetailsPage(page);

    // Task 2: Navigate to Daraz.pk
    await test.step('Navigate to Daraz.pk Homepage', async () => {
      await homePage.goto();
    });

    // Task 3: Search for "electronics"
    await test.step('Search for Electronics', async () => {
      await homePage.searchProduct('electronics');
      await searchResultsPage.verifySearchResultsLoaded('electronics');
    });

    // Task 4: Apply Brand Filter
    await test.step('Apply Brand Filter', async () => {
      await searchResultsPage.applyFirstAvailableBrandFilter();
    });

    // Task 5: Apply Price Filter (500 - 5000 PKR)
    await test.step('Apply Price Filter (500 - 5000 PKR)', async () => {
      await searchResultsPage.applyPriceFilter(500, 5000);
    });

    // Task 6: Validate Product Count > 0
    await test.step('Validate Product Count is greater than 0', async () => {
      const productCount = await searchResultsPage.getProductCount();
      console.log(`Total products found after filtering: ${productCount}`);
      expect(productCount).toBeGreaterThan(0);
    });

    // Task 7: Open Product Details Page
    await test.step('Open First Product Details Page', async () => {
      await searchResultsPage.clickFirstProduct();
      await productDetailsPage.verifyProductPageLoaded();
    });

    // Task 8: Verify Free Shipping Availability
    await test.step('Verify Free Shipping Availability', async () => {
      await productDetailsPage.verifyFreeShippingIfAvailable();
    });
  });
});