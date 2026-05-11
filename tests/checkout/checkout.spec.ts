import { test, expect } from '../../src/fixtures';

import { checkoutData } from '../../src/data/checkout.data';

/**
 * TC-003: Checkout order form should not be submittable without required contact fields
 * Feature: Checkout | Type: Functional / Validation | Priority: Critical
 */
test.describe('TC-003: Checkout order form validation on empty submission', () => {

  test.beforeEach(async ({ page, productPage }) => {
    // Precondition: add a product to cart
    await page.goto(checkoutData.productPath);
    await productPage.clickBuy();
    await page.goto(checkoutData.orderPath);
  });

  test('should show validation errors and remain on order page when submitting empty form', async ({ page, checkoutPage }) => {
    // Step 1: Click Order Now with all fields empty
    await checkoutPage.clickOrderNow();

    // Assert: user stays on an order page (not redirected to a confirmation page)
    await expect(page).toHaveURL(checkoutData.orderUrlPattern);

    // Assert: validation error block is visible with the required-fields message
    await expect(checkoutPage.getValidationError()).toBeVisible();
    await expect(checkoutPage.getValidationError()).toContainText(checkoutData.validationErrorMessage);
  });
});
