import { Page, Locator } from '@playwright/test';

import { BasePage } from './BasePage';

import { IProductCard } from '../types';

export class HomePage extends BasePage {
  private readonly searchButton: Locator = this.page.getByRole('button', { name: 'Search' });
  private readonly searchInput: Locator = this.page.locator('#LBautocomplete');
  private readonly productList: Locator = this.page.locator('#items');
  // li:not(.stored) — filters out hidden detail rows interleaved with product cards
  private readonly productCards: Locator = this.page.locator('#items li:not(.stored)');

  constructor(page: Page) {
    super(page);
  }

  getSearchInput(): Locator {
    return this.searchInput;
  }

  getProductList(): Locator {
    return this.productList;
  }

  async enterSearchTerm(term: string): Promise<void> {
    await this.searchInput.fill(term);
  }

  async clickSearchButton(): Promise<void> {
    await this.searchButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async collectProductCards(): Promise<IProductCard[]> {
    await this.productList.waitFor({ state: 'visible' });
    const count = await this.productCards.count();
    const cards: IProductCard[] = [];

    for (let i = 0; i < count; i++) {
      const card = this.productCards.nth(i);
      // <small> contains: "[PART_NO]  Model1, Model2, ..., Octavia, ..."
      const compatibilityText = (await card.locator('small').first().textContent().catch(() => '')) ?? '';
      const title = (await card.locator('strong').first().textContent().catch(() => `Product #${i + 1}`))?.trim() ?? `Product #${i + 1}`;
      cards.push({ title, compatibilityText });
    }

    return cards;
  }
}
