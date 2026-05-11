## 1. Project Overview

- **Repo:** `skoda-parts-e2e`
- **Target:** https://www.skoda-parts.com/online-store.html
- **Purpose:** End-to-end UI test automation for the Skoda Parts online store
- **Primary features under test:** Search, Checkout

---

## 2. Tech Stack

| Tool | Details |
|---|---|
| Language | TypeScript |
| Framework | Playwright (latest) |
| Browser | Chromium only |
| Node | Latest LTS |
| Package Manager | npm |
| CI | GitHub Actions (future) |

---

## 3. Folder Structure

```
skoda-parts-e2e/
├── src/
│   ├── fixtures/
│   │   └── index.ts                  # All custom fixtures wired here
│   ├── pages/
│   │   ├── BasePage.ts               # Shared page methods
│   │   ├── HomePage.ts               # Home/search feature page object
│   │   └── CheckoutPage.ts           # Checkout feature page object
│   ├── components/
│   │   └── [Name].component.ts       # Reusable UI components
│   ├── data/
│   │   ├── search.data.ts            # Static test data for search
│   │   └── checkout.data.ts          # Static test data for checkout
│   ├── types/
│   │   └── index.ts                  # Shared TypeScript interfaces
│   └── utils/
│       └── helpers.ts                # Pure helper functions
├── tests/
│   ├── search/
│   │   └── search.spec.ts
│   └── checkout/
│       └── checkout.spec.ts
├── test-results/                     # Gitignored
├── .env.prod.example                 # Committed — template only
├── EXPLORATORY_ANALYSIS.md
├── CLAUDE.md
├── README.md
├── playwright.config.ts
├── tsconfig.json
└── package.json
```

---

## 4. Design Pattern — POM + Playwright Fixtures

- Page objects encapsulate **all selectors and interactions** for a given page
- Fixtures wire page objects into tests — **never instantiate page objects inside tests**
- Components (`src/components/`) encapsulate reusable UI pieces shared across pages
- One page object file per page or feature
- One component file per reusable UI component

---

## 5. Commands

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install chromium

# Run all tests
npm run test

# Run search tests only
npm run test:search

# Run checkout tests only
npm run test:checkout

# Run with headed browser
npm run test:headed

# Open HTML report
npm run report
```

---

## 6. Coding Standards

### Naming Conventions

| Asset | Convention | Example |
|---|---|---|
| Page objects | `PascalCase` + `Page` suffix | `SearchPage.ts` |
| Components | `PascalCase` + `.component.ts` | `NavBar.component.ts` |
| Fixtures | `camelCase` | `searchPage` |
| Test files | `kebab-case` + `.spec.ts` | `search.spec.ts` |
| Data files | `kebab-case` + `.data.ts` | `search.data.ts` |
| Helper functions | `camelCase` | `formatPrice()` |
| Types/Interfaces | `PascalCase` + `I` prefix | `ISearchData` |
| Methods | `camelCase` atomic verbs | `enterSearchTerm()` |

### Import Order

Always follow this order — one blank line between each group:

```typescript
// 1. Playwright imports
import { test, expect } from '@playwright/test';

// 2. Internal src/ imports (fixtures, pages, components, utils)
import { homePage } from '../../src/fixtures';
import { findIncompatibleCards, incompatibleCardsMessage } from '../../src/utils/helpers';

// 3. Data imports
import { searchData } from '../../src/data/search.data';
```

---

## 7. Best Practices

- Keep tests **independent** — no shared state between tests
- Use **realistic data** from `src/data/`
- **One feature per** `describe` block
- **One behaviour per** `test`
- Test titles follow: `should [expected behaviour] when [condition]`

### Anti-Patterns to Avoid

- Long test files → split by feature, use POM
- Tests that depend on execution order
- Testing multiple features in one test

---

## 8. Page Object Rules

**Do:**
- Keep all locators in page objects — single source of truth
- Expose elements for custom assertions in tests
- Use descriptive, atomic method names — `enterSearchTerm()` not `fillSearch()`
- Keep methods focused — one action per method

**Don't:**
- Don't include assertions in page methods — keep assertions in tests
- Don't expose implementation details — hide complex interactions
- Don't make page objects too large — split into components
- Don't share state between page object instances

---

## 9. Component Rules

- Create components in `src/components/` with `.component.ts` suffix
- Components represent reusable UI pieces (e.g. navbar, modal, cart drawer)
- Components follow the same rules as page objects

---

## 10. Helper / Utility Rules

- Pure functions with no side effects
- No browser state — take `page` as a parameter if needed
- Promote to fixture if setup/teardown is needed
- Promote to page object if many page interactions grow
- Keep small and focused

---

## 11. Selector Strategy

Use selectors in this priority order:

```typescript
// 1. Role-based (preferred)
page.getByRole('button', { name: 'Search' })

// 2. Label-based (forms)
page.getByLabel('Search input')

// 3. Placeholder
page.getByPlaceholder('Search parts...')

// 4. Text content
page.getByText('Add to cart')

// 5. Test ID
page.getByTestId('search-results')

// 6. CSS selector — third-party site, no testId available
page.locator('.search-results__list')

// 7. XPath — when CSS is not sufficient
page.locator('//div[@class="product-list"]/span')
```

**Rules:**
- Always prefer semantic selectors first
- CSS and XPath are acceptable for this third-party site
- Always use stable class names — never dynamic or auto-generated ones
- Always add a comment when using CSS or XPath explaining why
- Avoid positional selectors like `nth(0)` unless absolutely unavoidable

---

## 12. Environment & Config

- `baseURL` is defined in `playwright.config.ts` — never hardcode URLs in tests or page objects
- `.env.prod` is gitignored — never commit it
- `.env.prod.example` is committed as a template

---

## 13. What Claude Must NOT Do

- Never modify `playwright.config.ts` without explicit instruction
- Never modify `CLAUDE.md` without explicit instruction
- Never add dependencies to `package.json` without asking first
- Never create test files outside the `tests/` folder
- Never put assertions inside page objects
- Never combine multiple features in one test
- Never hardcode URLs, test data, or credentials inline
- Never use `page.waitForTimeout()` — use proper Playwright waiting strategies
- Never skip a test with `test.skip()` without adding a comment explaining why