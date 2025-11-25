// src/pages/navigation/MainNavigationPage.ts
import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '@pages/base/BasePage';
import * as allure from 'allure-js-commons';

/**
 * MainNavigationPage - Page Object for ELITEA main navigation
 * Handles Discover Menu, Quick actions, Project switching
 */
export class MainNavigationPage extends BasePage {
    // Discover Menu items
    readonly chatMenuItem: Locator;
    readonly promptsMenuItem: Locator;
    readonly datasourcesMenuItem: Locator;
    readonly agentsMenuItem: Locator;
    readonly pipelinesMenuItem: Locator;
    readonly collectionsMenuItem: Locator;
    readonly artifactsMenuItem: Locator;

    // Toolbar components
    readonly searchInput: Locator;
    readonly viewSwitcherButton: Locator;
    readonly quickActionButton: Locator;
    readonly notificationsBell: Locator;
    readonly projectSwitcher: Locator;
    readonly userAvatar: Locator;
    readonly settingsButton: Locator;

    constructor(page: Page) {
        super(page);

        // Discover Menu - боковое меню
        this.chatMenuItem = page.getByRole('link', { name: /^chat$/i });
        this.promptsMenuItem = page.getByRole('link', { name: /^prompts$/i });
        this.datasourcesMenuItem = page.getByRole('link', { name: /^datasources$/i });
        this.agentsMenuItem = page.getByRole('link', { name: /^agents$/i });
        this.pipelinesMenuItem = page.getByRole('link', { name: /^pipelines$/i });
        this.collectionsMenuItem = page.getByRole('link', { name: /^collections$/i });
        this.artifactsMenuItem = page.getByRole('link', { name: /^artifacts$/i });

        // Toolbar
        this.searchInput = page.getByPlaceholder(/search|find/i);
        this.viewSwitcherButton = page.locator('[data-testid="view-switcher"], button:has-text("Card"), button:has-text("Table")');
        this.quickActionButton = page.locator('button[aria-label*="Create"], button:has-text("+")').first();
        this.notificationsBell = page.locator('[aria-label*="notification"], [data-testid="notifications-bell"]');
        this.projectSwitcher = page.locator('[data-testid="project-switcher"], button:has-text("Project")');
        this.userAvatar = page.locator('[data-testid="user-avatar"], img[alt*="avatar"], button:has([alt*="avatar"])');
        this.settingsButton = page.locator('a:has-text("Settings"), button:has-text("Settings")');
    }

    /**
     * Navigate to Agents menu
     */
    async navigateToAgents() {
        await allure.step('Navigate to Agents menu', async () => {
            await this.click(this.agentsMenuItem);
            await this.page.waitForURL(/.*\/agents/);
            await this.waitForPageLoad();
        });
    }

    /**
     * Navigate to Chat menu
     */
    async navigateToChat() {
        await this.click(this.chatMenuItem);
        await this.page.waitForURL(/.*\/chat/);
    }

    /**
     * Search for items in current menu
     * @param searchTerm - Search query
     */
    async search(searchTerm: string) {
        await allure.step(`Search for: ${searchTerm}`, async () => {
            await this.fill(this.searchInput, searchTerm);
            await this.page.keyboard.press('Enter');
            await this.page.waitForTimeout(1000); // Wait for search results
        });
    }

    /**
     * Switch view between Card and Table
     * @param viewType - 'card' or 'table'
     */
    async switchView(viewType: 'card' | 'table') {
        await allure.step(`Switch to ${viewType} view`, async () => {
            await this.click(this.viewSwitcherButton);
            // Additional logic if needed to select specific view
        });
    }

    /**
     * Click Quick Action button (context-dependent: +Agent, +Prompt, etc.)
     */
    async clickQuickAction() {
        await this.click(this.quickActionButton);
    }

    /**
     * Open Settings
     */
    async openSettings() {
        await allure.step('Open Settings', async () => {
            await this.click(this.userAvatar);
            await this.click(this.settingsButton);
        });
    }

    /**
     * Assert current menu is active
     * @param menuName - Expected active menu
     */
    async assertActiveMenu(menuName: 'agents' | 'chat' | 'prompts' | 'datasources') {
        await expect(this.page).toHaveURL(new RegExp(`.*/${menuName}`));
    }
}