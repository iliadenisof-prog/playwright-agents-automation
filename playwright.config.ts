import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

/**
 * Playwright Test Configuration
 * See https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
    testDir: './tests',

    /* Maximum time one test can run */
    timeout: 60 * 1000,

    /* Expect timeout for assertions */
    expect: {
        timeout: 10 * 1000,
    },

    /* Run tests in files in parallel */
    fullyParallel: true,

    /* Fail the build on CI if you accidentally left test.only in the source code */
    forbidOnly: !!process.env.CI,

    /* Retry on CI only */
    retries: process.env.CI ? 2 : 0,

    /* Opt out of parallel tests on CI */
    workers: process.env.CI ? 4 : undefined,

    /* Reporter to use */
    reporter: [
        ['list'],
        ['html', { outputFolder: 'playwright-report', open: 'never' }],
        ['json', { outputFile: 'test-results/results.json' }],
        ['junit', { outputFile: 'test-results/junit.xml' }],
        ['allure-playwright', {
            outputFolder: 'allure-results',
            detail: true,
            suiteTitle: true,
        }],
    ],

    /* Shared settings for all the projects */
    use: {
        /* Base URL */
        baseURL: process.env.BASE_URL || 'http://localhost:3000',

        /* Collect trace on first retry */
        trace: 'retain-on-failure',

        /* Screenshot on failure */
        screenshot: 'only-on-failure',

        /* Video on failure */
        video: 'retain-on-failure',

        /* Browser context options */
        viewport: { width: 1920, height: 1080 },

        /* Ignore HTTPS errors */
        ignoreHTTPSErrors: true,

        /* Maximum time for actions like click */
        actionTimeout: 10 * 1000,

        /* Navigation timeout */
        navigationTimeout: 30 * 1000,
    },

    /* Configure projects for major browsers */
    projects: [
        /* Setup project - runs authentication */
        {
            name: 'setup',
            testMatch: /.*\.setup\.ts/,
        },

        /* Chromium */
        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome'],
                // Use authenticated state from setup
                storageState: 'playwright/.auth/user.json',
            },
            dependencies: ['setup'],
        },

        /* Firefox */
        {
            name: 'firefox',
            use: {
                ...devices['Desktop Firefox'],
                storageState: 'playwright/.auth/user.json',
            },
            dependencies: ['setup'],
        },

        /* WebKit */
        {
            name: 'webkit',
            use: {
                ...devices['Desktop Safari'],
                storageState: 'playwright/.auth/user.json',
            },
            dependencies: ['setup'],
        },

        /* Mobile viewports */
        // {
        //   name: 'Mobile Chrome',
        //   use: {
        //     ...devices['Pixel 5'],
        //     storageState: 'playwright/.auth/user.json',
        //   },
        //   dependencies: ['setup'],
        // },
    ],

    /* Folder for test artifacts */
    outputDir: 'test-results/',

    /* Run your local dev server before starting the tests */
    // webServer: {
    //   command: 'npm run start',
    //   url: 'http://localhost:3000',
    //   reuseExistingServer: !process.env.CI,
    //   timeout: 120 * 1000,
    // },
});