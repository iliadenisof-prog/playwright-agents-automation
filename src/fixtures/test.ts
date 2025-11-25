// GOAL: Creating custom fixtures for Page Objects
// CONCEPT: Dependency Injection pattern for tests
// ANALOGY: Similar to @BeforeMethod in TestNG or @Autowired in Spring

import { test as base } from '@playwright/test';
import { LoginPage } from '@pages/auth/LoginPage';
import { MainNavigationPage } from '@pages/navigation/MainNavigationPage';
import { AgentsListPage } from '@pages/agents/AgentsListPage';
import { AgentFormPage } from '@pages/agents/AgentFormPage';
import { AgentDetailsPage } from '@pages/agents/AgentDetailsPage';
import { NotificationComponent } from '@pages/components/NotificationComponent';

/**
 * Custom Test Fixtures
 *
 * WHAT ARE FIXTURES?
 * - These are objects that are automatically created for each test
 * - Playwright passes them into the test as parameters
 * - Cleanup happens automatically after the test
 *
 * HOW IT WORKS:
 *
 * WITHOUT FIXTURES (bad):
 * test('my test', async ({ page }) => {
 *   const agentsPage = new AgentsListPage(page);
 *   const formPage = new AgentFormPage(page);
 *   // ... test code
 * });
 *
 * WITH FIXTURES (good):
 * test('my test', async ({ agentsPage, formPage }) => {
 *   // Page Objects are already created and ready to use!
 *   // ... test code
 * });
 *
 * ADVANTAGES:
 * - Less boilerplate code
 * - Type-safe: TypeScript knows types of all Page Objects
 * - Automatic initialization
 * - Easy to add new fixtures
 */

// Define types for our fixtures
// This allows TypeScript to automatically suggest available methods
type EliteaFixtures = {
    // Authentication
    loginPage: LoginPage;

    // Navigation
    navigationPage: MainNavigationPage;

    // Agents Module
    agentsPage: AgentsListPage;
    agentFormPage: AgentFormPage;
    agentDetailsPage: AgentDetailsPage;

    // Components
    notification: NotificationComponent;
};

/**
 * Create extended test with our fixtures
 *
 * USAGE IN TESTS:
 * import { test, expect } from '@fixtures/test';
 *
 * test('my test', async ({ agentsPage, agentFormPage }) => {
 *   // Use Page Objects directly
 * });
 */
export const test = base.extend<EliteaFixtures>({

    /**
     * LoginPage Fixture
     *
     * NOTE:
     * Usually not used in tests, since auth.setup.ts already performed login
     * But can be useful for authentication tests themselves
     */
    loginPage: async ({ page }, use) => {
        // Create LoginPage instance
        const loginPage = new LoginPage(page);

        // Pass fixture to test
        await use(loginPage);

        // Cleanup (if needed) happens here automatically
        // Not required in this case
    },

    /**
     * MainNavigationPage Fixture
     *
     * USAGE:
     * await navigationPage.navigateToAgents();
     * await navigationPage.search('My Agent');
     */
    navigationPage: async ({ page }, use) => {
        const navigationPage = new MainNavigationPage(page);
        await use(navigationPage);
    },

    /**
     * AgentsListPage Fixture
     *
     * USAGE:
     * await agentsPage.goto();
     * await agentsPage.clickCreateAgent();
     * await agentsPage.searchAgents('Test Agent');
     */
    agentsPage: async ({ page }, use) => {
        const agentsPage = new AgentsListPage(page);
        await use(agentsPage);
    },

    /**
     * AgentFormPage Fixture
     *
     * USAGE:
     * await agentFormPage.fillCompleteForm(agentData);
     * await agentFormPage.clickSave();
     */
    agentFormPage: async ({ page }, use) => {
        const agentFormPage = new AgentFormPage(page);
        await use(agentFormPage);
    },

    /**
     * AgentDetailsPage Fixture
     *
     * USAGE:
     * await agentDetailsPage.assertAgentCreatedSuccessfully('Agent Name');
     * await agentDetailsPage.clickEdit();
     */
    agentDetailsPage: async ({ page }, use) => {
        const agentDetailsPage = new AgentDetailsPage(page);
        await use(agentDetailsPage);
    },

    /**
     * NotificationComponent Fixture
     *
     * USAGE:
     * await notification.waitForSuccessMessage();
     * const message = await notification.getSuccessMessage();
     */
    notification: async ({ page }, use) => {
        const notification = new NotificationComponent(page);
        await use(notification);
    },
});

/**
 * Export expect for use in tests
 *
 * WHY:
 * So that tests import both test and expect from one place:
 * import { test, expect } from '@fixtures/test';
 */
export { expect } from '@playwright/test';