// src/pages/agents/AgentDetailsPage.ts
import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '@pages/base/BasePage';
import * as allure from 'allure-js-commons';

/**
 * AgentDetailsPage - Page Object for viewing agent details
 * Includes Edit, Delete, Duplicate, Save New Version actions
 */
export class AgentDetailsPage extends BasePage {
    // Agent information display
    readonly agentNameHeading: Locator;
    readonly agentDescription: Locator;
    readonly agentInstructions: Locator;
    readonly agentModel: Locator;
    readonly agentTemperature: Locator;
    readonly agentTags: Locator;
    readonly agentToolkits: Locator;

    // Action buttons
    readonly editButton: Locator;
    readonly deleteButton: Locator;
    readonly duplicateButton: Locator;
    readonly shareButton: Locator;
    readonly likeButton: Locator;

    // Success/Error messages
    readonly successMessage: Locator;
    readonly errorMessage: Locator;

    // Delete confirmation modal
    readonly deleteModal: Locator;
    readonly confirmDeleteButton: Locator;
    readonly cancelDeleteButton: Locator;

    // Metadata
    readonly createdAt: Locator;
    readonly updatedAt: Locator;
    readonly version: Locator;
    readonly author: Locator;

    constructor(page: Page) {
        super(page);

        // Agent information
        this.agentNameHeading = page.locator('h1[data-testid="agent-name"], h1').first();
        this.agentDescription = page.locator('[data-testid="agent-description"], .agent-description');
        this.agentInstructions = page.locator('[data-testid="agent-instructions"], .agent-instructions');
        this.agentModel = page.locator('[data-testid="agent-model"]');
        this.agentTemperature = page.locator('[data-testid="agent-temperature"]');
        this.agentTags = page.locator('[data-testid="agent-tags"], .tag-chip');
        this.agentToolkits = page.locator('[data-testid="agent-toolkits"], .toolkit-badge');

        // Action buttons
        this.editButton = page.getByRole('button', { name: /edit/i });
        this.deleteButton = page.getByRole('button', { name: /delete/i });
        this.duplicateButton = page.getByRole('button', { name: /duplicate|copy/i });
        this.shareButton = page.getByRole('button', { name: /share|publish/i });
        this.likeButton = page.getByRole('button', { name: /like|favorite/i });

        // Messages
        this.successMessage = page.locator('[role="alert"].success, .success-message, .toast-success');
        this.errorMessage = page.locator('[role="alert"].error, .error-message, .toast-error');

        // Delete modal
        this.deleteModal = page.locator('[role="dialog"], .modal, [data-testid="delete-modal"]');
        this.confirmDeleteButton = this.deleteModal.getByRole('button', { name: /confirm|delete|yes/i });
        this.cancelDeleteButton = this.deleteModal.getByRole('button', { name: /cancel|no/i });

        // Metadata
        this.createdAt = page.locator('[data-testid="created-at"]');
        this.updatedAt = page.locator('[data-testid="updated-at"]');
        this.version = page.locator('[data-testid="version"]');
        this.author = page.locator('[data-testid="author"]');
    }

    /**
     * Click Edit button
     */
    async clickEdit() {
        await allure.step('Click Edit button', async () => {
            await this.click(this.editButton);
            await this.page.waitForURL(/.*\/agents\/[a-zA-Z0-9-]+\/edit/);
        });
    }

    /**
     * Click Delete and confirm in modal
     */
    async clickDeleteAndConfirm() {
        await allure.step('Delete agent and confirm', async () => {
            await this.click(this.deleteButton);
            await this.waitForElement(this.deleteModal, 'visible');
            await this.click(this.confirmDeleteButton);

            // Wait for redirect to agents list
            await this.page.waitForURL(/.*\/agents\/?$/);
        });
    }

    /**
     * Click Delete and cancel
     */
    async clickDeleteAndCancel() {
        await allure.step('Click Delete and cancel', async () => {
            await this.click(this.deleteButton);
            await this.waitForElement(this.deleteModal, 'visible');
            await this.click(this.cancelDeleteButton);
            await this.waitForElement(this.deleteModal, 'hidden');
        });
    }

    /**
     * Click Duplicate button
     */
    async clickDuplicate() {
        await allure.step('Click Duplicate button', async () => {
            await this.click(this.duplicateButton);
            await this.page.waitForURL(/.*\/agents\/(new|create)/);
        });
    }

    /**
     * Click Share/Publish button
     */
    async clickShare() {
        await this.click(this.shareButton);
    }

    /**
     * Click Like button
     */
    async clickLike() {
        await this.click(this.likeButton);
    }

    /**
     * Assert success message after creation
     */
    async assertAgentCreatedSuccessfully() {
        await allure.step('Verify agent created successfully', async () => {
            await expect(this.successMessage).toBeVisible({ timeout: 10000 });
            await expect(this.successMessage).toHaveText(/created|success/i);
        });
    }

    /**
     * Assert success message after update
     */
    async assertAgentUpdatedSuccessfully() {
        await allure.step('Verify agent updated successfully', async () => {
            await expect(this.successMessage).toBeVisible();
            await expect(this.successMessage).toHaveText(/updated|saved|success/i);
        });
    }

    /**
     * Assert agent name matches expected
     * @param expectedName - Expected agent name
     */
    async assertAgentName(expectedName: string) {
        await expect(this.agentNameHeading).toHaveText(expectedName);
    }

    /**
     * Assert agent description
     * @param expectedDescription - Expected description
     */
    async assertAgentDescription(expectedDescription: string) {
        await expect(this.agentDescription).toContainText(expectedDescription);
    }

    /**
     * Assert agent instructions
     * @param expectedInstructions - Expected instructions
     */
    async assertAgentInstructions(expectedInstructions: string) {
        await expect(this.agentInstructions).toContainText(expectedInstructions);
    }

    /**
     * Assert agent has specific tag
     * @param tagName - Tag name to verify
     */
    async assertHasTag(tagName: string) {
        const tagLocator = this.agentTags.filter({ hasText: tagName });
        await expect(tagLocator).toBeVisible();
    }

    /**
     * Assert agent has specific toolkit
     * @param toolkitName - Toolkit name to verify
     */
    async assertHasToolkit(toolkitName: string) {
        const toolkitLocator = this.agentToolkits.filter({ hasText: toolkitName });
        await expect(toolkitLocator).toBeVisible();
    }

    /**
     * Get agent name text
     */
    async getAgentName(): Promise<string> {
        return await this.getText(this.agentNameHeading);
    }

    /**
     * Get agent description text
     */
    async getAgentDescription(): Promise<string> {
        return await this.getText(this.agentDescription);
    }

    /**
     * Get agent instructions text
     */
    async getAgentInstructions(): Promise<string> {
        return await this.getText(this.agentInstructions);
    }

    /**
     * Assert delete modal is visible
     */
    async assertDeleteModalVisible() {
        await expect(this.deleteModal).toBeVisible();
    }

    /**
     * Assert success/error toast message
     * @param messageType - 'success' or 'error'
     * @param pattern - Message pattern to match
     */
    async assertToastMessage(messageType: 'success' | 'error', pattern: RegExp) {
        const locator = messageType === 'success' ? this.successMessage : this.errorMessage;
        await expect(locator).toBeVisible();
        await expect(locator).toHaveText(pattern);
    }
}