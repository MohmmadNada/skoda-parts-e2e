import { Page } from '@playwright/test';

import { BasePage } from './BasePage';

export class ProductPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async clickBuy(): Promise<void> {
    await this.page.getByRole('button', { name: 'Buy' }).click();
  }
}
