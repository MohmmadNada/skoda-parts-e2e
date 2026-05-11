import { IProductCard, IAutocompleteSuggestion } from '../types';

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

export function findSuggestionsWithoutModel(suggestions: IAutocompleteSuggestion[], model: string): IAutocompleteSuggestion[] {
  return suggestions.filter(s => !s.modelTags.includes(model));
}

export function missingSuggestionModelMessage(suggestions: IAutocompleteSuggestion[], model: string): string {
  return (
    `${suggestions.length} autocomplete suggestion(s) missing "${model}" model tag:\n` +
    suggestions
      .map((s, i) => `  ${i + 1}. "${s.title}" — models: [${s.modelTags.join(', ')}]`)
      .join('\n')
  );
}
