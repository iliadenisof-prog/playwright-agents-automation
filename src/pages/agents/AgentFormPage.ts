// src/pages/agents/AgentFormPage.ts
import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '@pages/base/BasePage';
import * as allure from 'allure-js-commons';

/**
 * AgentFormPage - Page Object for Agent creation/editing form
 * Handles all form fields including mandatory and optional
 */
export class AgentFormPage extends BasePage {
    // Mandatory fields
    readonly nameInput: Locator;
    readonly descriptionInput: Locator;
    readonly instructionsTextarea: Locator;

    // Optional fields
    readonly modelSelect: Locator;
    readonly temperatureSlider: Locator;
    readonly temperatureInput: Locator;
    readonly topPSlider: Locator;
    readonly topPInput: Locator;

    // Tags
    readonly tagsInput: Locator;
    readonly addedTags: Locator;

    // Toolkits
    readonly addToolkitButton: Locator;
    readonly toolkitDropdown: Locator;
    readonly selectedToolkits: Locator;

    // Conversation starters
    readonly conversationStartersSection: Locator;
    readonly addConversationStarterButton: Locator;
    readonly conversationStarterInput: Locator;

    // Welcome message
    readonly welcomeMessageInput: Locator;

    // Buttons
    readonly saveButton: Locator;
    readonly cancelButton: Locator;
    readonly saveNewVersionButton: Locator;

    // Form title
    readonly formTitle: Locator;

    // Validation errors
    readonly nameError: Locator;
    readonly descriptionError: Locator;
    readonly instructionsError: Locator;
    readonly formError: Locator;

    constructor(page: Page) {
        super(page);

        // Mandatory fields
        this.nameInput = page.locator('input[name="name"], input[id="name"], [data-testid="agent-name-input"]');
        this.descriptionInput = page.locator('textarea[name="description"], input[name="description"], [data-testid="agent-description-input"]');
        this.instructionsTextarea = page.locator('textarea[name="instructions"], [data-testid="agent-instructions-input"]');

        // Optional configuration
        this.modelSelect = page.locator('select[name="model"], [data-testid="model-select"]');
        this.temperatureSlider = page.locator('input[type="range"][name="temperature"]');
        this.temperatureInput = page.locator('input[type="number"][name="temperature"]');
        this.topPSlider = page.locator('input[type="range"][name="topP"]');
        this.topPInput = page.locator('input[type="number"][name="topP"]');

        // Tags
        this.tagsInput = page.locator('input[placeholder*="tag"], [data-testid="tags-input"]');
        this.addedTags = page.locator('[data-testid="tag-chip"], .tag-chip, .badge');

        // Toolkits
        this.addToolkitButton = page.getByRole('button', { name: /add.*toolkit|toolkit/i });
        this.toolkitDropdown = page.locator('[data-testid="toolkit-dropdown"], select[name="toolkit"]');
        this.selectedToolkits = page.locator('[data-testid="selected-toolkit"], .toolkit-item');

        // Conversation starters
        this.conversationStartersSection = page.locator('[data-testid="conversation-starters"]');
        this.addConversationStarterButton = page.getByRole('button', { name: /add.*starter|conversation.*starter/i });
        this.conversationStarterInput = page.locator('input[name*="starter"], [data-testid="starter-input"]');

        // Welcome message
        this.welcomeMessageInput = page.locator('textarea[name="welcomeMessage"], [data-testid="welcome-message-input"]');

        // Action buttons
        this.saveButton = page.getByRole('button', { name: /^save$/i });
        this.cancelButton = page.getByRole('button', { name: /cancel/i });
        this.saveNewVersionButton = page.getByRole('button', { name: /save.*new.*version/i });

        // Form title
        this.formTitle = page.locator('h1, h2').first();

        // Validation errors
        this.nameError = page.locator('[data-testid="name-error"], .error:near(input[name="name"])');
        this.descriptionError = page.locator('[data-testid="description-error"]');
        this.instructionsError = page.locator('[data-testid="instructions-error"]');
        this.formError = page.locator('[role="alert"].error, .form-error, .error-message');
    }

    /**
     * Fill mandatory fields
     * @param name - Agent name
     * @param description - Agent description
     * @param instructions - Agent instructions
     */
    async fillMandatoryFields(name: string, description: string, instructions: string) {
        await allure.step('Fill mandatory fields', async () => {
            await this.fill(this.nameInput, name);
            await this.fill(this.descriptionInput, description);
            await this.fill(this.instructionsTextarea, instructions);
        });
    }

    /**
     * Fill agent name
     */
    async fillName(name: string) {
        await this.fill(this.nameInput, name);
    }

    /**
     * Fill agent description
     */
    async fillDescription(description: string) {
        await this.fill(this.descriptionInput, description);
    }

    /**
     * Fill agent instructions
     */
    async fillInstructions(instructions: string) {
        await this.fill(this.instructionsTextarea, instructions);
    }

    /**
     * Select AI model
     * @param modelName - Model name (e.g., 'gpt-4o-2024-11-20')
     */
    async selectModel(modelName: string) {
        await allure.step(`Select model: ${modelName}`, async () => {
            await this.modelSelect.selectOption(modelName);
        });
    }

    /**
     * Set temperature value
     * @param value - Temperature (0.1 - 1.0)
     */
    async setTemperature(value: number) {
        await allure.step(`Set temperature: ${value}`, async () => {
            if (await this.temperatureSlider.isVisible()) {
                await this.temperatureSlider.fill(value.toString());
            } else {
                await this.temperatureInput.fill(value.toString());
            }
        });
    }

    /**
     * Set Top P value
     * @param value - Top P (0 - 1)
     */
    async setTopP(value: number) {
        await allure.step(`Set Top P: ${value}`, async () => {
            if (await this.topPSlider.isVisible()) {
                await this.topPSlider.fill(value.toString());
            } else {
                await this.topPInput.fill(value.toString());
            }
        });
    }

    /**
     * Add tag to agent
     * @param tag - Tag name
     */
    async addTag(tag: string) {
        await allure.step(`Add tag: ${tag}`, async () => {
            await this.fill(this.tagsInput, tag);
            await this.page.keyboard.press('Enter');
        });
    }

    /**
     * Add multiple tags
     * @param tags - Array of tag names
     */
    async addTags(tags: string[]) {
        for (const tag of tags) {
            await this.addTag(tag);
        }
    }

    /**
     * Add toolkit to agent
     * @param toolkitName - Toolkit name (e.g., 'Jira', 'GitHub')
     */
    async addToolkit(toolkitName: string) {
        await allure.step(`Add toolkit: ${toolkitName}`, async () => {
            await this.click(this.addToolkitButton);
            await this.toolkitDropdown.selectOption(toolkitName);
            // Additional configuration might be needed for some toolkits
        });
    }

    /**
     * Add conversation starter
     * @param starterText - Conversation starter text
     */
    async addConversationStarter(starterText: string) {
        await allure.step(`Add conversation starter: ${starterText}`, async () => {
            await this.click(this.addConversationStarterButton);
            await this.fill(this.conversationStarterInput, starterText);
        });
    }

    /**
     * Set welcome message
     * @param message - Welcome message text
     */
    async setWelcomeMessage(message: string) {
        await this.fill(this.welcomeMessageInput, message);
    }

    /**
     * Fill complete agent form
     * @param agentData - Complete agent data object
     */
    async fillCompleteForm(agentData: {
        name: string;
        description: string;
        instructions: string;
        model?: string;
        temperature?: number;
        topP?: number;
        tags?: string[];
        toolkits?: string[];
        welcomeMessage?: string;
    }) {
        await allure.step('Fill complete agent form', async () => {
            // Mandatory fields
            await this.fillMandatoryFields(
                agentData.name,
                agentData.description,
                agentData.instructions
            );

            // Optional fields
            if (agentData.model) await this.selectModel(agentData.model);
            if (agentData.temperature !== undefined) await this.setTemperature(agentData.temperature);
            if (agentData.topP !== undefined) await this.setTopP(agentData.topP);
            if (agentData.tags && agentData.tags.length > 0) await this.addTags(agentData.tags);
            if (agentData.toolkits) {
                for (const toolkit of agentData.toolkits) {
                    await this.addToolkit(toolkit);
                }
            }
            if (agentData.welcomeMessage) await this.setWelcomeMessage(agentData.welcomeMessage);
        });
    }

    /**
     * Submit form (Save)
     */
    async submitForm() {
        await allure.step('Click Save button', async () => {
            await this.click(this.saveButton);
        });
    }

    /**
     * Click Save button (alias)
     */
    async clickSave() {
        await this.submitForm();
    }

    /**
     * Click Cancel button
     */
    async clickCancel() {
        await this.click(this.cancelButton);
    }

    /**
     * Click Save New Version button
     */
    async clickSaveNewVersion() {
        await allure.step('Click Save New Version', async () => {
            await this.click(this.saveNewVersionButton);
        });
    }

    /**
     * Clear entire form
     */
    async clearForm() {
        await allure.step('Clear form', async () => {
            await this.nameInput.clear();
            await this.descriptionInput.clear();
            await this.instructionsTextarea.clear();
        });
    }

    /**
     * Assert form title (Create vs Edit)
     * @param expectedTitle - Expected title pattern
     */
    async assertTitle(expectedTitle: RegExp) {
        await expect(this.formTitle).toHaveText(expectedTitle);
    }

    /**
     * Assert name field validation error
     * @param pattern - Error message pattern
     */
    async assertNameError(pattern?: RegExp) {
        await allure.step('Verify name validation error', async () => {
            await expect(this.nameError).toBeVisible();
            if (pattern) {
                await expect(this.nameError).toHaveText(pattern);
            }
        });
    }

    /**
     * Assert description field validation error
     */
    async assertDescriptionError() {
        await expect(this.descriptionError).toBeVisible();
    }

    /**
     * Assert instructions field validation error
     */
    async assertInstructionsError() {
        await expect(this.instructionsError).toBeVisible();
    }

    /**
     * Assert duplicate name error
     */
    async assertDuplicateNameError() {
        await allure.step('Verify duplicate name error', async () => {
            const errorLocator = this.page.getByText(/name.*already.*exists|duplicate.*name|must.*be.*unique/i);
            await expect(errorLocator).toBeVisible();
        });
    }

    /**
     * Assert general form error
     * @param pattern - Error message pattern
     */
    async assertFormError(pattern: RegExp) {
        await expect(this.formError).toBeVisible();
        await expect(this.formError).toHaveText(pattern);
    }

    /**
     * Assert form is in Edit mode (not Create)
     */
    async assertEditMode() {
        await expect(this.saveNewVersionButton).toBeVisible();
    }

    /**
     * Assert form is in Create mode (not Edit)
     */
    async assertCreateMode() {
        await expect(this.saveButton).toBeVisible();
        await expect(this.saveNewVersionButton).not.toBeVisible();
    }
}