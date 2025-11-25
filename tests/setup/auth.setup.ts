// GOAL: Perform authorization once and save state for all tests
// CONCEPT: Setup Project - special Playwright project that runs before main tests
// ANALOGY: Similar to @BeforeAll in JUnit, but with browser state persistence

import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '@pages/auth/LoginPage';

// Path to file where authentication state will be saved
// This file contains cookies and localStorage after successful login
const authFile = 'playwright/.auth/user.json';

/**
 * Setup Test: Keycloak Authentication
 *
 * WHY A SEPARATE TEST?
 * - Playwright will run this test once before all others
 * - Result (storage state) will be reused in all subsequent tests
 * - This saves execution time for the entire test suite
 *
 * HOW IT WORKS:
 * 1. Playwright creates a new browser context
 * 2. We perform login through Keycloak
 * 3. Playwright saves cookies and localStorage to a file
 * 4. All other tests load this file at startup
 *
 * IMPORTANT:
 * - If login changes, this test will fail, and all others too
 * - Make sure credentials are correct in .env file
 */
setup('authenticate with Keycloak', async ({ page }) => {
    // STEP 1: Create LoginPage instance
    // Page Object Pattern: encapsulate page logic
    const loginPage = new LoginPage(page);

    // STEP 2: Navigate to login page
    // BasePage.goto() automatically waits for page load
    await loginPage.goto();

    // STEP 3: Perform login
    // Credentials are taken from process.env (loaded from .env file)
    // NEVER store credentials in code!
    const username = process.env.TEST_USERNAME!;
    const password = process.env.TEST_PASSWORD!;

    // Check that credentials are set
    if (!username || !password) {
        throw new Error(
            'TEST_USERNAME and TEST_PASSWORD must be set in .env file!\n' +
            'Example:\n' +
            'TEST_USERNAME=alita@elitea.ai\n' +
            'TEST_PASSWORD=your-password'
        );
    }

    // Perform login via Page Object
    await loginPage.login(username, password);

    // STEP 4: Verify successful login
    // After successful login Keycloak redirects to /agents or /chat
    await expect(page).toHaveURL(/\/(agents|chat)/, {
        timeout: 15000, // Keycloak may redirect slowly, give 15 seconds
    });

    // Additional check: ensure UI is loaded
    // Wait for navigation element appearance (sign of successful authorization)
    await page.waitForSelector('[data-testid="discover-menu"], nav, aside', {
        timeout: 10000,
        state: 'visible',
    });

    // Log success for debugging
    console.log('Authentication successful, saving storage state...');

    // STEP 5: Save authentication state to file
    // This file will be used in all subsequent tests
    // Contains: cookies, localStorage, sessionStorage
    await page.context().storageState({ path: authFile });

    console.log(`Storage state saved to: ${authFile}`);
});

/**
 * ADDITIONAL INFORMATION
 *
 * How it's configured in playwright.config.ts:
 *
 * projects: [
 *   {
 *     name: 'setup',
 *     testMatch: /.*\.setup\.ts/,  // <- This file will run first
 *   },
 *   {
 *     name: 'chromium',
 *     use: {
 *       ...devices['Desktop Chrome'],
 *       storageState: authFile,  // <- Load saved state
 *     },
 *     dependencies: ['setup'],  // <- Run setup first
 *   },
 * ]
 *
 * Result:
 * - Login is performed 1 time
 * - All tests start with already logged in user
 * - Suite execution time is reduced by 70-80%
 */