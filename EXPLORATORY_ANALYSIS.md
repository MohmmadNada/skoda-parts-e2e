# Task 1: Exploratory Analysis — Škoda Parts Catalog
**URL:** https://www.skoda-parts.com
**Tester:** Mohammad Nada
**Date:** 11 May 2026
**Browser:** Chrome (latest)

---

## Prioritization Rationale

The two areas chosen for exploration were **Search** and **Checkout**, in that order.

**Why Search first:**
Search is the primary discovery mechanism on any e-commerce catalog. A broken
or misleading search directly impacts every user's ability to find the right
part. Since the site is model-specific (Škoda Octavia), the highest risk is that
the model filter is not enforced — causing users to see and potentially purchase
incompatible parts. This is a high-probability, high-impact risk that needed to
be assessed first.

**Why Checkout second:**
Checkout is the highest-value user journey — it is where business revenue is
realized. Any functional gap here (missing steps, unclear flow, broken
submission) is a critical blocker. After confirming search issues, exploring
whether a user can even complete a purchase was the natural next priority.

**Why these two areas over others (e.g., category pages, product pages):**
Search and Checkout represent the two ends of the user journey — finding a part
and buying it. Issues in these areas have the broadest impact. Category and
product page findings (model filtering, empty compatibility table) were
surfaced as related observations during navigation between these two areas.

---

## Area 1: Search

### What
Testing the search functionality including the autocomplete/suggestion dropdown
and the search results page, using the Škoda Octavia model context.

### Why
Search is the primary way users find parts quickly. If search does not respect
the selected model filter, users will be overwhelmed with irrelevant results from
other models, leading to wrong part purchases or loss of trust in the catalog.

### How
- Typed search terms (e.g., "oil") into the search box with "Octavia" selected
  in the model dropdown
- Observed autocomplete suggestions before submitting
- Clicked Search and reviewed the results page
- Checked whether results were scoped to the Octavia model

### Observations
| ID | Description | Severity |
|---|---|---|
| [SEARCH-1] | Autocomplete shows results from all models, not just Octavia | Major |
| [SEARCH-2] | Search results page returns parts from all models (268 results) instead of Octavia only | Major |

**Additional insight:** The model-scoped URL (`/spare-parts/octavia/oil.html`) suggests the
intent to filter by model exists architecturally, but the filtering is not
applied to the data returned — indicating a backend/query issue rather than a
UI bug.

---

## Area 2: Checkout

### What
Testing the end-to-end order/checkout flow from the shopping cart through
to the order placement page.

### Why
Checkout is the most critical user journey — it directly impacts revenue.
Any missing steps, unclear flows, or broken functionality here means users
cannot complete a purchase, which is a critical business failure.

### How
- Navigated to the shopping cart with existing items
- Proceeded to the Order page via "Order cart items"
- Reviewed all sections: contact info, billing address, delivery, payment,
  discount code, and order submission
- Checked whether all required checkout steps were present and functional

### Observations
| ID | Description | Severity |
|---|---|---|
| [CHECKOUT-1] | No payment method selection section exists on the checkout page | Critical |
| [CHECKOUT-2] | Delivery options are hidden until a country is selected, giving no upfront shipping cost visibility | Minor |

**Additional insight:** The absence of a payment method section is either a
critical functional bug or the site operates on a "pay later / invoice" model —
but this is not communicated to the user anywhere on the order page, making it
an ambiguity risk regardless.

---

## Related Observations (surfaced during navigation)

These findings were noted while moving between the two main areas and are
included as supporting observations:

| ID | Area | Description | Severity |
|---|---|---|---|
| [CATEGORY-1] | Category Page | Product listing not filtered to selected model — same root cause as Search findings | Major |
| [PRODUCT-1] | Product Detail | Engine compatibility table is empty (headers shown, no data rows) | Major |
| [404-1] | Error Handling | 404 page browser tab title shows raw URL slug instead of a proper error title | Minor |

---

## Overall Findings Summary

| ID | Area | Description | Severity |
|---|---|---|---|
| [SEARCH-1] | Search – Autocomplete | Autocomplete not filtered to selected model | Major |
| [SEARCH-2] | Search – Results | Search results not filtered to selected model | Major |
| [CHECKOUT-1] | Checkout | No payment method selection on order page | Critical |
| [CHECKOUT-2] | Checkout | Delivery options hidden until country is selected | Minor |
| [CATEGORY-1] | Category Page | Product listing not filtered to selected model | Major |
| [PRODUCT-1] | Product Detail | Engine compatibility table is empty | Major |
| [404-1] | Error Handling | 404 page tab title shows raw URL slug | Minor |