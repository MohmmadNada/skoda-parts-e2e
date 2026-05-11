import { IProductCard } from '../types';

export function findIncompatibleCards(cards: IProductCard[], model: string): IProductCard[] {
  return cards.filter(card => !card.compatibilityText.includes(model));
}

export function incompatibleCardsMessage(cards: IProductCard[], model: string): string {
  return (
    `${cards.length} product(s) missing "${model}" compatibility:\n` +
    cards
      .map((p, i) => `  ${i + 1}. "${p.title}" — compat: "${p.compatibilityText.trim().slice(0, 120)}"`)
      .join('\n')
  );
}
