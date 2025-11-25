// src/pages/agents/AgentsListPage.ts
import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '@pages/base/BasePage';
import * as allure from 'allure-js-commons';

/**
 * AgentsListPage - Page Object for ELITEA Agents list page
 * Supports both Card and Table views
 */
export class AgentsListPage extends BasePage {
    // Quick action button (context: Agents menu)
    readonly createAgentButton: Locator;

    // View switcher
    readonly cardViewButton: Locator;
    readonly tableViewButton: Locator;

    // Agent cards (Card view)
    readonly agentCards: Locator;
    readonly agentCardName: Locator;
    readonly agentCardDescription: Locator;
    readonly agentCardTags: Locator;

    // Agent table rows (Table view)
    readonly agentTableRows: Locator;
    readonly agentTableNameColumn: Locator;

    // Search and filters
    readonly searchInput: Locator;
    readonly tagFilter: Locator;
    readonly typeFilter: Locator;

    // Tabs
    readonly latestTab: Locator;
    readonly myLikesTab: Locator;
    readonly trendingTab: Locator;

    // Empty state
    readonly emptyStateMessage: Locator;

    constructor(page: Page) {
        super(page, '/agents');

        // Create button (Quick Action в контексте Agents)
        this.createAgentButton = page.getByRole('button', {
            name: /\+.*agent|create.*agent|new.*agent/i
        });

        // View switcher
        this.cardViewButton = page.getByRole('button', { name: /card/i });
        this.tableViewButton = page.getByRole('button', { name: /table|list/i });

        // Card view locators
        this.agentCards = page.locator('[data-testid="agent-card"], .agent-card, [class*="AgentCard"]');
        this.agentCardName = page.locator('[data-testid="agent-name"], .agent-name, h3, h4').first();
        this.agentCardDescription = page.locator('[data-testid="agent-description"], .agent-description');
        this.agentCardTags = page.locator('[data-testid="agent-tags"], .agent-tags, .tag');

        // Table view locators
        this.agentTableRows = page.locator('table tbody tr, [role="row"]');
        this.agentTableNameColumn = page.locator('table td:first-child, [role="cell"]:first-child');

        // Search and filters
        this.searchInput = page.getByPlaceholder(/search/i);
        this.tagFilter = page.getByPlaceholder(/filter.*tag|tag/i);
        this.typeFilter = page.locator('[data-testid="type-filter"], select[name="type"]');

        // Tabs
        this.latestTab = page.getByRole('tab', { name: /latest/i });
        this.myLikesTab = page.getByRole('tab', { name: /my likes|liked/i });
        this.trendingTab = page.getByRole('tab', { name: /trending/i });

        // Empty state
        this.emptyStateMessage = page.locator('[data-testid="empty-state"], .empty-state');
    }

    /**
     * Click Create Agent button (Quick Action)
     */
    async clickCreateAgent() {
        await allure.step('Click Create Agent button', async () => {
            await this.click(this.createAgentButton);
            await this.page.waitForURL(/.*\/agents\/(new|create)/);
        });
    }

    /**
     * Switch to Card view
     */
    async switchToCardView() {
        await this.click(this.cardViewButton);
        await this.waitForElement(this.agentCards.first(), 'visible');
    }

    /**
     * Switch to Table view
     */
    async switchToTableView() {
        await this.click(this.tableViewButton);
        await this.waitForElement(this.agentTableRows.first(), 'visible');
    }

    /**
     * Search agents by name or description
     * @param searchTerm - Search query
     */
    async searchAgents(searchTerm: string) {
        await allure.step(`Search agents: ${searchTerm}`, async () => {
            await this.fill(this.searchInput, searchTerm);
            await this.page.keyboard.press('Enter');
            await this.page.waitForTimeout(500);
        });
    }

    /**
     * Filter agents by tag
     * @param tag - Tag name
     */
    async filterByTag(tag: string) {
        await allure.step(`Filter by tag: ${tag}`, async () => {
            await this.fill(this.tagFilter, tag);
            await this.page.keyboard.press('Enter');
            await this.page.waitForTimeout(500);
        });
    }

    /**
     * Click on agent card by name (Card view)
     * @param agentName - Agent name
     */
    async clickAgentCard(agentName: string) {
        await allure.step(`Click on agent: ${agentName}`, async () => {
            // Ищем карточку, содержащую имя агента
            const agentCard = this.page.locator(`[data-testid="agent-card"]:has-text("${agentName}"), .agent-card:has-text("${agentName}")`).first();
            await agentCard.click();
            await this.page.waitForURL(/.*\/agents\/[a-zA-Z0-9-]+$/);
        });
    }

    /**
     * Click on agent in table by name (Table view)
     * @param agentName - Agent name
     */
    async clickAgentInTable(agentName: string) {
        await allure.step(`Click agent in table: ${agentName}`, async () => {
            const agentRow = this.page.locator(`tr:has-text("${agentName}")`).first();
            await agentRow.click();
        });
    }

    /**
     * Assert agent is visible in the list
     * @param agentName - Expected agent name
     */
    async assertAgentVisible(agentName: string) {
        await allure.step(`Verify agent "${agentName}" is visible`, async () => {
            const agentLocator = this.page.getByText(agentName, { exact: true }).first();
            await expect(agentLocator).toBeVisible({ timeout: 10000 });
        });
    }

    /**
     * Assert agent is NOT visible
     * @param agentName - Agent name that should not be visible
     */
    async assertAgentNotVisible(agentName: string) {
        await allure.step(`Verify agent "${agentName}" is not visible`, async () => {
            const agentLocator = this.page.getByText(agentName, { exact: true });
            await expect(agentLocator).not.toBeVisible();
        });
    }

    /**
     * Get count of visible agents (Card view)
     */
    async getAgentCount(): Promise<number> {
        return await this.agentCards.count();
    }

    /**
     * Get all agent names from current view
     */
    async getAllAgentNames(): Promise<string[]> {
        const names: string[] = [];
        const cards = await this.agentCards.all();

        for (const card of cards) {
            const nameElement = card.locator('[data-testid="agent-name"], h3, h4').first();
            const name = await nameElement.textContent();
            if (name) names.push(name.trim());
        }

        return names;
    }

    /**
     * Assert empty state is displayed
     */
    async assertEmptyState() {
        await expect(this.emptyStateMessage).toBeVisible();
    }

    /**
     * Navigate to Latest tab
     */
    async goToLatestTab() {
        await this.click(this.latestTab);
    }

    /**
     * Navigate to Trending tab
     */
    async goToTrendingTab() {
        await this.click(this.trendingTab);
    }
}