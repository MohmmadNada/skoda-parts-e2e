# skoda-parts-e2e

End-to-end test automation for the [Škoda Parts online store](https://www.skoda-parts.com/online-store.html).

---

## How to Run

### Prerequisites

- Node.js (LTS)
- npm

### Install

```bash
npm install
npx playwright install chromium
```

### Run Tests

```bash
# Run all tests
npm run test

# Run search tests only
npm run test:search

# Run checkout tests only
npm run test:checkout

# Run with headed browser (visible)
npm run test:headed
```

### HTML Report

After every local run the HTML report opens in your browser automatically.

To re-open it later:

```bash
npm run report
```

> On CI (`CI=true`) the report is generated but not auto-opened.

---

## Coverage Strategy

High-level automation candidates across the site — not exhaustive, ordered by risk.

**Search**
- Model filter enforced on search results (TC-001 ✅)
- Autocomplete suggestions scoped to selected model (TC-002 ✅)
- Empty search term — no results or graceful empty state
- Search with special characters — no crash or broken layout
- Search from a different model context returns different results

**Checkout**
- Empty form submission triggers inline validation (TC-003 ✅)
- Invalid email format is rejected
- Delivery options appear only after country is selected
- Coupon code field — valid and invalid codes
- Full happy-path order placement (smoke test)

**Cart**
- Add a product to cart — item count updates in header
- Remove a product — cart empties correctly
- Cart state persists across page navigation

**Category & Product Pages**
- Category listing respects the selected model filter
- Product detail page shows correct part number and compatibility

**Navigation / Regression**
- 404 page renders a proper error title (not a raw URL slug)
- Model dropdown selection persists when navigating between pages

---

## Architecture & Reasoning

### Tools

| Tool | Why |
|---|---|
| **Playwright** | Native TypeScript support, reliable auto-waiting, a powerful locator engine, and built-in tracing/screenshots. Faster and more stable than WebDriver-based tools for modern web apps. |
| **TypeScript** | Catches selector typos and data shape mismatches at compile time. Makes refactoring safer — renaming a data field surfaces every broken reference immediately. |
| **Chromium only** | Keeps the suite fast and focused for this assignment. Adding Firefox or WebKit is a one-line change in `playwright.config.ts`. |

### Patterns

**Page Object Model (POM)**
All locators and UI interactions live in `src/pages/`. Tests never touch selectors directly. When the site changes a CSS class, only the page object needs updating — not every test that uses it.

**Playwright Fixtures**
Page objects are wired via `base.extend()` in `src/fixtures/index.ts`. Tests receive page objects as function parameters — no `new` calls inside tests, no shared state between tests, and easy to extend with new pages.

**Typed Test Data**
Every test input, expected value, and URL pattern is defined in `src/data/` and typed via interfaces in `src/types/`. Tests contain zero hardcoded strings. If the site's copy or a URL changes, one data file is the only change needed.

**Pure Helpers**
Filtering and failure-message logic that would otherwise clutter tests lives in `src/utils/helpers.ts` as stateless functions. They have no browser dependency, are easy to unit-test, and can be shared across any spec file.

### Folder Structure

```
skoda-parts-e2e/
├── src/
│   ├── data/          # Static test data (search, checkout)
│   ├── fixtures/      # Playwright fixture wiring
│   ├── pages/         # Page Objects (BasePage, HomePage, CheckoutPage, ProductPage)
│   ├── types/         # TypeScript interfaces
│   └── utils/         # Pure helper functions
└── tests/
    ├── search/        # TC-001, TC-002
    └── checkout/      # TC-003
```
