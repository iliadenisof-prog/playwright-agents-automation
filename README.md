# Playwright Agents Automation Framework

Production-ready test automation framework for the ELITEA Agents application, built with Playwright and TypeScript.

## Table of Contents

- [Overview](#overview)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running Tests](#running-tests)
- [Reporting](#reporting)
- [Development](#development)
- [CI/CD](#cicd)
- [Troubleshooting](#troubleshooting)

## Overview

This framework provides comprehensive E2E test automation for the ELITEA Agents application using:
- **Page Object Model (POM)** - Maintainable and reusable page abstractions
- **Custom Fixtures** - Dependency injection for Page Objects
- **Data Factory Pattern** - Dynamic test data generation with Faker.js
- **Allure Reporting** - Rich test execution reports
- **Multi-browser Support** - Chromium, Firefox, and WebKit

## Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **Playwright** | ^1.48.2 | E2E testing framework |
| **TypeScript** | ^5.7.2 | Type-safe test development |
| **Node.js** | >=18.0.0 | Runtime environment |
| **Allure** | ^3.0.3 | Test reporting |
| **Faker.js** | ^9.2.0 | Test data generation |
| **ESLint** | ^9.15.0 | Code quality |
| **Prettier** | ^3.4.2 | Code formatting |

## Project Structure

```
playwright-agents-automation/
├── src/
│   ├── pages/                 # Page Object Models
│   │   ├── base/              # BasePage with common methods
│   │   ├── auth/              # Login page
│   │   ├── agents/            # Agent-specific pages
│   │   ├── navigation/        # Navigation page
│   │   └── components/        # Reusable UI components
│   ├── fixtures/              # Custom Playwright fixtures
│   ├── utils/                 # Helper utilities
│   │   └── test-data/         # Test data factories
│   ├── types/                 # TypeScript type definitions
│   └── api/                   # API helpers (future)
├── tests/
│   ├── setup/                 # Authentication setup
│   └── e2e/                   # E2E test specs
│       └── agents/            # Agent module tests
├── config/                    # Environment configs (future)
├── test-results/              # Test execution results
├── playwright-report/         # Playwright HTML report
├── allure-results/            # Allure raw results
├── allure-report/             # Allure HTML report
├── .env                       # Environment variables (not in git)
├── playwright.config.ts       # Playwright configuration
└── tsconfig.json              # TypeScript configuration
```

## Prerequisites

Before you begin, ensure you have the following installed:

### Required Software

1. **Node.js** (v18 or higher)
   ```bash
   node --version  # Should be >= 18.0.0
   ```

2. **npm** (v9 or higher)
   ```bash
   npm --version  # Should be >= 9.0.0
   ```

3. **Git**
   ```bash
   git --version
   ```

### Recommended Tools

- **Visual Studio Code** or **IntelliJ IDEA** with TypeScript support
- **Allure Command Line** (optional, for local report viewing)

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd playwright-agents-automation
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required npm packages including Playwright, TypeScript, ESLint, and Prettier.

### 3. Install Playwright Browsers

```bash
npx playwright install
```

Or install with system dependencies (recommended for CI/CD):

```bash
npx playwright install --with-deps
```

This downloads Chromium, Firefox, and WebKit browsers.

### 4. Verify Installation

```bash
npm run type-check
```

If successful, you should see no TypeScript errors.

## Configuration

### 1. Environment Variables

Create a `.env` file in the project root:

```bash
cp .env.example .env  # If .env.example exists
# OR create manually:
touch .env
```

Add the following configuration:

```env
# Application URL
BASE_URL=https://auth.elitea.ai

# Test User Credentials
TEST_USERNAME=your-username@elitea.ai
TEST_PASSWORD=your-secure-password

# Optional: Jira Integration
JIRA_HOST=your-jira-instance.atlassian.net
JIRA_EMAIL=your-email@company.com
JIRA_API_TOKEN=your-jira-api-token

# Optional: Additional Settings
HEADLESS=true
SLOW_MO=0
```

**Important:**
- Never commit `.env` file to version control
- Use valid ELITEA credentials for `TEST_USERNAME` and `TEST_PASSWORD`
- The `.env` file is already in `.gitignore`

### 2. Playwright Configuration

Main configuration is in `playwright.config.ts`. Key settings:

- **Test Timeout:** 60 seconds per test
- **Expect Timeout:** 10 seconds for assertions
- **Retries:** 2 retries in CI, 0 locally
- **Workers:** 4 parallel workers in CI, unlimited locally
- **Browsers:** Chromium, Firefox, WebKit
- **Reporters:** List, HTML, JSON, JUnit, Allure

To modify, edit `playwright.config.ts`:

```typescript
export default defineConfig({
    timeout: 60 * 1000,        // Adjust test timeout
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 4 : undefined,
    // ... other settings
});
```

## Running Tests

### Basic Commands

```bash
# Run all tests
npm test

# Run tests in headed mode (see browser)
npm run test:headed

# Run tests in debug mode
npm run test:debug

# Run tests in UI mode (interactive)
npm run test:ui
```

### Browser-Specific Tests

```bash
# Run only in Chromium
npm run test:chromium

# Run only in Firefox
npm run test:firefox

# Run only in WebKit (Safari)
npm run test:webkit
```

### Tag-Based Test Execution

```bash
# Run smoke tests only
npm run test:smoke

# Run regression tests
npm run test:regression

# Run API tests (when implemented)
npm run test:api
```

### Advanced Playwright Commands

```bash
# Run specific test file
npx playwright test tests/e2e/agents/tc01-create-agent-mandatory-fields.spec.ts

# Run tests matching pattern
npx playwright test --grep "create agent"

# Run tests with specific tag
npx playwright test --grep @smoke

# Run failed tests only
npx playwright test --last-failed

# Run tests with tracing
npx playwright test --trace on
```

## Reporting

### Playwright HTML Report

After test execution, view the built-in HTML report:

```bash
npm run report
# OR
npx playwright show-report
```

The report opens automatically in your browser at `http://localhost:9323`.

### Allure Report

Generate and view Allure report:

```bash
# Generate Allure report
npm run allure:generate

# Open generated report
npm run allure:open

# Generate and serve in one command
npm run allure:serve
```

### Report Artifacts

Test execution generates the following artifacts:

- **Screenshots:** Captured on test failure
- **Videos:** Recorded on test failure
- **Traces:** Playwright trace files for debugging
- **Logs:** Execution logs in JSON format

Find artifacts in `test-results/` directory.

### Clean Reports

Remove all test artifacts:

```bash
npm run clean
```

## Development

### Writing New Tests

1. **Create Test File:**

```typescript
// tests/e2e/agents/tc02-create-agent-negative.spec.ts
import { test, expect } from '@fixtures/test';
import { EliteaAgentDataFactory } from '@utils/test-data/EliteaAgentDataFactory';

test.describe('TC02: Create Agent - Negative Scenarios', () => {
    test('should show error when mandatory fields are empty', async ({
        agentsPage,
        agentFormPage,
        notification,
    }) => {
        // ARRANGE: Prepare test data
        const invalidAgent = EliteaAgentDataFactory.createWithoutName();

        // ACT: Execute actions
        await agentsPage.goto();
        await agentsPage.clickCreateAgent();
        await agentFormPage.fillDescription(invalidAgent.description);
        await agentFormPage.clickSave();

        // ASSERT: Verify error
        await notification.waitForErrorMessage();
        await agentFormPage.assertNameError(/required|mandatory/i);
    });
});
```

2. **Create Page Object:**

```typescript
// src/pages/agents/MyNewPage.ts
import { Page, Locator } from '@playwright/test';
import { BasePage } from '@pages/base/BasePage';

export class MyNewPage extends BasePage {
    readonly myLocator: Locator;

    constructor(page: Page) {
        super(page, '/my-url');
        this.myLocator = page.locator('[data-testid="my-element"]');
    }

    async myAction() {
        await this.click(this.myLocator);
    }
}
```

3. **Add to Fixtures:**

```typescript
// src/fixtures/test.ts
import { MyNewPage } from '@pages/agents/MyNewPage';

type EliteaFixtures = {
    // ... existing fixtures
    myNewPage: MyNewPage;
};

export const test = base.extend<EliteaFixtures>({
    // ... existing fixtures
    myNewPage: async ({ page }, use) => {
        await use(new MyNewPage(page));
    },
});
```

### Code Quality

```bash
# Run linting
npm run lint

# Fix linting issues
npm run lint:fix

# Check code formatting
npm run format:check

# Format code
npm run format
```

### Pre-commit Hooks

The project uses Husky and lint-staged for pre-commit checks:

```bash
# Install Husky hooks
npm run prepare
```

On every commit:
- ESLint runs on staged `.ts` files
- Prettier formats staged files
- Type checking runs

### TypeScript Path Aliases

Use configured path aliases for cleaner imports:

```typescript
// Instead of:
import { LoginPage } from '../../src/pages/auth/LoginPage';

// Use:
import { LoginPage } from '@pages/auth/LoginPage';
```

Available aliases:
- `@pages/*` → `src/pages/*`
- `@fixtures/*` → `src/fixtures/*`
- `@utils/*` → `src/utils/*`
- `@types/*` → `src/types/*`
- `@api/*` → `src/api/*`
- `@config/*` → `config/*`
- `@test-data/*` → `src/utils/test-data/*`

## CI/CD

### GitHub Actions (Future Implementation)

Create `.github/workflows/playwright.yml`:

```yaml
name: Playwright Tests

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]
  schedule:
    - cron: '0 2 * * *'  # Daily at 2 AM

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        browser: [chromium, firefox, webkit]
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - name: Install dependencies
        run: npm ci
      - name: Install Playwright browsers
        run: npx playwright install --with-deps
      - name: Run tests
        run: npm test -- --project=${{ matrix.browser }}
        env:
          TEST_USERNAME: ${{ secrets.TEST_USERNAME }}
          TEST_PASSWORD: ${{ secrets.TEST_PASSWORD }}
      - name: Upload Allure results
        if: always()
        uses: actions/upload-artifact@v3
        with:
          name: allure-results
          path: allure-results/
```

### Environment-Specific Runs

```bash
# Development environment
BASE_URL=https://dev.elitea.ai npm test

# Staging environment
BASE_URL=https://staging.elitea.ai npm test

# Production environment (smoke tests only)
BASE_URL=https://elitea.ai npm run test:smoke
```

## Troubleshooting

### Common Issues

#### 1. **Browsers Not Installed**

**Error:**
```
Error: browserType.launch: Executable doesn't exist
```

**Solution:**
```bash
npx playwright install --with-deps
```

#### 2. **Authentication Failure**

**Error:**
```
TimeoutError: page.waitForURL: Timeout 10000ms exceeded
Error message: "Invalid username or password"
```

**Solution:**
- Verify credentials in `.env` file
- Ensure `TEST_USERNAME` and `TEST_PASSWORD` are correct
- Check if account is not locked
- Verify `BASE_URL` is correct

#### 3. **TypeScript Import Errors**

**Error:**
```
Cannot find module '@types/agent.types'
```

**Solution:**
- Use relative imports for custom types
- Run `npm run type-check` to verify
- Check `tsconfig.json` path aliases

#### 4. **Port Already in Use**

**Error:**
```
Port 9323 is already in use
```

**Solution:**
```bash
# Kill process using the port (Windows)
netstat -ano | findstr :9323
taskkill /PID <PID> /F

# Kill process (Mac/Linux)
lsof -ti:9323 | xargs kill
```

#### 5. **Tests Timing Out**

**Solution:**
- Increase timeout in `playwright.config.ts`
- Check network connectivity
- Verify application is accessible
- Use headed mode to debug: `npm run test:headed`

### Debug Mode

Run tests in debug mode with Playwright Inspector:

```bash
# Debug specific test
npx playwright test tests/e2e/agents/tc01-create-agent-mandatory-fields.spec.ts --debug

# Debug with UI mode
npm run test:ui
```

### View Trace Files

After test failure, view detailed trace:

```bash
npx playwright show-trace test-results/<test-name>/trace.zip
```

### Verbose Logging

Enable verbose logging:

```bash
DEBUG=pw:api npm test
```

## Best Practices

### Test Development

1. **Use Page Objects** - Never interact with locators directly in tests
2. **Use Fixtures** - Leverage DI pattern for cleaner test code
3. **AAA Pattern** - Structure tests with Arrange-Act-Assert
4. **Test Isolation** - Each test should be independent
5. **Unique Test Data** - Use factories to generate unique data
6. **Explicit Waits** - Never use arbitrary sleeps
7. **Descriptive Names** - Use clear test and variable names

### Locator Strategy

Priority order:
1. `data-testid` attributes (preferred)
2. Role-based selectors
3. Text content
4. CSS selectors (last resort)

```typescript
// Best
page.locator('[data-testid="submit-button"]')

// Good
page.getByRole('button', { name: 'Submit' })

// OK
page.getByText('Submit')

// Avoid if possible
page.locator('.btn-primary')
```

### Error Handling

```typescript
// Take screenshot on error
try {
    await somePage.performAction();
} catch (error) {
    await somePage.takeScreenshot('error-state');
    throw error;
}
```

## Contributing

1. Create feature branch from `develop`
2. Write tests following project patterns
3. Ensure all tests pass locally
4. Run linting and formatting
5. Create pull request with description
6. Wait for CI/CD checks to pass
7. Request code review

## Support

For issues or questions:
- Create GitHub issue
- Contact QA team
- Check Playwright documentation: https://playwright.dev

## License

MIT License - see LICENSE file for details

---

**Framework Version:** 1.0.0
**Last Updated:** 2025-01-25
**Maintained by:** QA Automation Team
