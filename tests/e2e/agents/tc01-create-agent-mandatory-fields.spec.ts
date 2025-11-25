// GOAL: TC01 - Create Agent with All Mandatory Fields (Positive)
// CONCEPT: End-to-End test for creating agent with mandatory fields
// PATTERN: Arrange-Act-Assert (AAA)

import { test, expect } from '@fixtures/test';
import { EliteaAgentDataFactory } from '@utils/test-data/EliteaAgentDataFactory';
import type { EliteaAgentData } from '../../../src/types/agent.types';

/**
 * TEST SUITE: Agent Creation - Positive Scenarios
 *
 * SCOPE:
 * - Creating agent with valid data
 * - Verifying successful save
 * - Verification of display in list
 *
 * PRE-CONDITIONS:
 * - User is authorized (via auth.setup.ts)
 * - Database in consistent state
 * - No conflicting agent names
 */
test.describe('TC01: Create Agent with Mandatory Fields', () => {

    /**
     * MAIN TEST CASE: TC01
     *
     * TEST OBJECTIVE:
     * Verify that a user can successfully create an agent by providing
     * all mandatory fields (Name, Description, Instructions)
     *
     * EXPECTED RESULT:
     * - Agent is created successfully
     * - Success notification is displayed
     * - Agent appears in the agents list
     * - All provided data is correctly saved
     *
     * PRIORITY: High (Critical Path)
     * TAGS: @smoke @agents @crud @positive
     */
    test('should create agent with all mandatory fields', async ({
                                                                     agentsPage,
                                                                     agentFormPage,
                                                                     agentDetailsPage,
                                                                     notification,
                                                                 }) => {

        // ARRANGE: Prepare test data
        // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

        // Generate test data using Factory
        // createMinimal() creates agent with only mandatory fields
        const agentData: EliteaAgentData = EliteaAgentDataFactory.createMinimal();

        // Log test data for debugging
        console.log('Test Data:', {
            name: agentData.name,
            descriptionLength: agentData.description.length,
            instructionsLength: agentData.instructions.length,
        });

        // ACT: Execute test actions
        // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

        // STEP 1: Navigate to agents list page
        // BasePage.goto() automatically waits for loading
        await test.step('Navigate to Agents page', async () => {
            await agentsPage.goto();
        });

        // STEP 2: Click "Create Agent" button
        // Opens agent creation form
        await test.step('Click Create Agent button', async () => {
            await agentsPage.clickCreateAgent();
        });

        // STEP 3: Fill mandatory fields
        // Name, Description, Instructions
        await test.step('Fill mandatory fields', async () => {
            await agentFormPage.fillName(agentData.name);
            await agentFormPage.fillDescription(agentData.description);
            await agentFormPage.fillInstructions(agentData.instructions);
        });

        // STEP 4: Save agent
        // Click Save button
        await test.step('Save agent', async () => {
            await agentFormPage.clickSave();
        });

        // ASSERT: Verify expected result
        // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

        // ASSERTION 1: Success Notification
        // Verify that success notification appeared
        await test.step('Verify success notification appears', async () => {
            await notification.waitForSuccessMessage();
            const successMessage = await notification.getSuccessMessage();

            // Verify that message contains key words
            expect(successMessage).toMatch(/success|created|saved/i);

            console.log('Success notification:', successMessage);
        });

        // ASSERTION 2: Agent Details Page
        // Verify that we are on agent details page
        await test.step('Verify redirected to agent details page', async () => {
            // URL should contain /agents/:id
            await expect(agentDetailsPage.page).toHaveURL(/\/agents\/[a-zA-Z0-9-]+/);

            console.log('Redirected to:', agentDetailsPage.page.url());
        });

        // ASSERTION 3: Agent Data on Details Page
        // Verify that all data is correctly saved
        await test.step('Verify agent data is displayed correctly', async () => {
            // Agent name
            const displayedName = await agentDetailsPage.getAgentName();
            expect(displayedName).toBe(agentData.name);

            // Agent description
            const displayedDescription = await agentDetailsPage.getAgentDescription();
            expect(displayedDescription).toBe(agentData.description);

            // Agent instructions
            const displayedInstructions = await agentDetailsPage.getAgentInstructions();
            expect(displayedInstructions).toBe(agentData.instructions);

            console.log('All agent data verified on details page');
        });

        // ASSERTION 4: Agent in List
        // Return to list and verify that agent is there
        await test.step('Verify agent appears in agents list', async () => {
            // Navigate back to list
            await agentsPage.goto();

            // Search for created agent
            await agentsPage.searchAgents(agentData.name);

            // Verify agent visibility
            await agentsPage.assertAgentVisible(agentData.name);

            console.log('Agent found in the list');
        });

        // TEST COMPLETED SUCCESSFULLY
        console.log('TC01 completed successfully!');
    });

    /**
     * ADDITIONAL TEST: Verify form validation indicators
     *
     * TEST OBJECTIVE:
     * Verify that mandatory fields show required indicators
     *
     * PRIORITY: Medium
     * TAGS: @validation @ui
     */
    test('should show required indicators for mandatory fields', async ({
                                                                            agentsPage,
                                                                            agentFormPage,
                                                                        }) => {

        await test.step('Navigate and open create form', async () => {
            await agentsPage.goto();
            await agentsPage.clickCreateAgent();
        });

        await test.step('Verify mandatory field indicators', async () => {
            // Verify that fields are marked as required
            // Usually it's an asterisk (*) or text "required"

            // Name field
            const nameLabel = await agentFormPage.nameInput.locator('..').textContent();
            expect(nameLabel).toMatch(/\*|required/i);

            // Description field
            const descLabel = await agentFormPage.descriptionInput.locator('..').textContent();
            expect(descLabel).toMatch(/\*|required/i);

            // Instructions field
            const instrLabel = await agentFormPage.instructionsTextarea.locator('..').textContent();
            expect(instrLabel).toMatch(/\*|required/i);

            console.log('All mandatory fields have required indicators');
        });
    });

    /**
     * ADDITIONAL TEST: Verify Save button is enabled with valid data
     *
     * TEST OBJECTIVE:
     * Verify that Save button becomes enabled when all mandatory fields are filled
     *
     * PRIORITY: Medium
     * TAGS: @validation @ui
     */
    test('should enable Save button when all mandatory fields are filled', async ({
                                                                                      agentsPage,
                                                                                      agentFormPage,
                                                                                  }) => {

        const agentData = EliteaAgentDataFactory.createMinimal();

        await test.step('Navigate and open create form', async () => {
            await agentsPage.goto();
            await agentsPage.clickCreateAgent();
        });

        await test.step('Verify Save button is initially disabled', async () => {
            // Save button should be disabled before filling fields
            await expect(agentFormPage.saveButton).toBeDisabled();
            console.log('Save button is disabled initially');
        });

        await test.step('Fill mandatory fields one by one', async () => {
            // Fill Name
            await agentFormPage.fillName(agentData.name);
            await expect(agentFormPage.saveButton).toBeDisabled(); // Still disabled

            // Fill Description
            await agentFormPage.fillDescription(agentData.description);
            await expect(agentFormPage.saveButton).toBeDisabled(); // Still disabled

            // Fill Instructions
            await agentFormPage.fillInstructions(agentData.instructions);

            console.log('All mandatory fields filled');
        });

        await test.step('Verify Save button is enabled', async () => {
            // After filling all fields button should become enabled
            await expect(agentFormPage.saveButton).toBeEnabled();
            console.log('Save button is enabled after filling all mandatory fields');
        });
    });
});