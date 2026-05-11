import { test, expect } from '../../src/fixtures';

import { searchData } from '../../src/data/search.data';
import { findIncompatibleCards, incompatibleCardsMessage, findSuggestionsWithoutModel, missingSuggestionModelMessage } from '../../src/utils/helpers';

/**
 * TC-001: Search results should only display products compatible with the selected model
 * Feature: Search | Type: Functional | Priority: High
 */
test.describe('TC-001: Search results compatibility with selected model', () => {

  test.beforeEach(async ({ page, homePage }) => {
    await page.goto(searchData.catalogPath);
  });

  test(`should return only ${searchData.expectedModel}-compatible products when searching "${searchData.term}"`, async ({ page, homePage }) => {
    // Step 1: Type search term
    await homePage.enterSearchTerm(searchData.term);

    // Step 2: Click Search
    await homePage.clickSearchButton();

    // Confirm results page loaded
    await expect(page).toHaveURL(new RegExp(searchData.term, 'i'));
    await expect(homePage.getProductList()).toBeVisible();

    // Step 4: Collect all product compatibility tags
    const cards = await homePage.collectProductCards();
    expect(cards.length, 'Expected at least one product in search results').toBeGreaterThan(0);

    // Assert: every product must include the expected model in its compatibility text
    const incompatible = findIncompatibleCards(cards, searchData.expectedModel);
    expect(incompatible, incompatibleCardsMessage(incompatible, searchData.expectedModel)).toHaveLength(0);
  });
});

/**
 * TC-002: Search autocomplete suggestions should be scoped to the selected model
 * Feature: Search – Autocomplete | Type: Functional | Priority: High
 */
test.describe('TC-002: Search autocomplete suggestions scoped to selected model', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(searchData.catalogPath);
  });

  test(`should show only ${searchData.expectedModel}-tagged suggestions when typing "${searchData.term}"`, async ({ homePage }) => {
    // Step 1: Type search term and wait for autocomplete dropdown
    await homePage.enterSearchTerm(searchData.term);
    await expect(homePage.getAutocompleteDropdown()).toBeVisible();

    // Step 2: Collect all product suggestion model tags
    const suggestions = await homePage.collectAutocompleteSuggestions();
    expect(suggestions.length, 'Expected at least one autocomplete suggestion').toBeGreaterThan(0);

    // Assert: every suggestion must include the expected model in its model tags
    const missing = findSuggestionsWithoutModel(suggestions, searchData.expectedModel);
    expect(missing, missingSuggestionModelMessage(missing, searchData.expectedModel)).toHaveLength(0);
  });
});
