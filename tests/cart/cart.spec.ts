/**
 * Test Suite: Cart
 *
 * Covers the shopping cart feature — specifically that the cart item count
 * in the page header updates correctly after a product is purchased.
 *
 * Precondition: the product page is reachable and the Buy button is present.
 * The cart is assumed empty at the start of each test (fresh browser context).
 *
 * Tests:
 *   TC-004 — Cart item count updates after adding a product
 */

import { test, expect } from '../../src/fixtures';

import { cartData } from '../../src/data/cart.data';

/**
 * TC-004: Cart item count should update after adding a product
 * Feature: Cart | Type: Functional | Priority: High
 */
test.describe('TC-004: Cart item count updates after adding a product', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(cartData.productPath);
  });

  test('should show 1 item in the cart after buying a product', async ({ page, productPage, homePage }) => {
    // Step 1: Add the product to the cart
    productPage.clickBuy();

    // Step 2: Verify the cart count reflects 1 item added
    await expect(homePage.getCartCount()).toHaveText(cartData.expectedCartCount);
  });
});
