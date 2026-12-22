# SauceDemo Playwright Framework

![Playwright Tests](https://github.com/CamilaMilenaIkkert/saucedemo-playwright-framework/actions/workflows/playwright.yml/badge.svg)

End-to-end and API test automation framework built with **Playwright** and **TypeScript**, using the **Page Object Model** pattern and a **GitHub Actions** CI pipeline.

The UI tests target [SauceDemo](https://www.saucedemo.com), a demo e-commerce site. The API tests target [restful-booker](https://restful-booker.herokuapp.com), a public practice API.

## What is covered

**UI (E2E)**
- Login: valid user, wrong password, locked-out user, empty username
- Cart: add and remove products, badge counter, cart contents
- Checkout: full purchase flow, and validation of required fields (first name, last name, postal code)

**API**
- Full CRUD flow: list, create, read, update, delete bookings
- Token-based authentication, including negative cases (no token, bad credentials)
- Non-existent resources returning 404

## Tech stack

- Playwright + TypeScript
- Page Object Model
- GitHub Actions (CI)
- HTML reports with screenshots, video and traces on failure

## Project structure

```
.
├── .github/workflows/playwright.yml   # CI pipeline
├── docs/BUGS.md                       # Bugs found during testing
├── pages/                             # Page Objects
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── tests/
│   ├── login.spec.ts
│   ├── checkout.spec.ts
│   └── api/booking.spec.ts
└── playwright.config.ts
```

## Getting started

Requirements: Node.js 20 or higher.

```bash
git clone https://github.com/CamilaMilenaIkkert/saucedemo-playwright-framework.git
cd saucedemo-playwright-framework
npm ci
npx playwright install chromium
```

## Running the tests

```bash
npm run test:chromium   # all tests in Chromium
npm run test:api        # API tests only
npm run test:ui         # Playwright UI mode
npm run report          # open the last HTML report
```

## Continuous integration

Every push and pull request to `main` runs the suite in GitHub Actions. The HTML report is uploaded as an artifact, and screenshots, videos and traces are kept when a test fails.

## Known bug documented

SauceDemo allows completing a purchase with an empty cart. The issue is documented in [docs/BUGS.md](docs/BUGS.md) and covered by an expected-failure test (`test.fail`), so it will flag when the bug gets fixed.

## Author

Camila Ikkert, QA Automation.
