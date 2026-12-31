# Daraz.pk Playwright Automation Project

End-to-end UI automation framework for Daraz.pk built with **Playwright** and the **Page Object Model (POM)** design pattern.

## Features Automated
1. Navigate to Daraz.pk homepage and verify successful load.
2. Search for **"electronics"** category.
3. Apply a Brand filter from the left filter panel.
4. Apply a Price Range filter (**500 – 5000 PKR**).
5. Validate that displayed product card count is greater than zero.
6. Open the first product details page and verify navigation.
7. Check and validate **Free Shipping / Free Delivery** availability.

## Project Structure
```text
├── pages/
│   ├── HomePage.js
│   ├── SearchResultsPage.js
│   └── ProductDetailsPage.js
├── tests/
│   └── daraz.spec.js
├── playwright.config.js
├── package.json
└── README.md