import { Page, Locator } from '@playwright/test';

import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  // CSS — third-party site, no testId available
  private readonly orderNowButton: Locator = this.page.locator('button.animateOnSubmit');
  private readonly validationError: Locator = this.page.locator('.hlInfo.error');

  constructor(page: Page) {
    super(page);
  }

  getValidationError(): Locator {
    return this.validationError;
  }

  async clickOrderNow(): Promise<void> {
    await this.orderNowButton.click();
  }
}
