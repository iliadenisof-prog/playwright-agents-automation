import { Page, Locator, expect } from '@playwright/test';
import * as allure from 'allure-js-commons';

/**
 * BasePage - Base class for all Page Objects
 * Provides common methods for page interactions, waiting, and assertions
 *
 * @example
 * export class LoginPage extends BasePage {
 *   constructor(page: Page) {
 *     super(page, '/login');
 *   }
 * }
 */
export class BasePage {
    readonly page: Page;
    readonly url: string;

    /**
     * @param page - Playwright Page object
     * @param url - Relative URL path (e.g., '/agents')
     */
    constructor(page: Page, url: string = '') {
        this.page = page;
        this.url = url;
    }

    /**
     * Navigate to the page URL
     * @param waitUntil - Wait until condition (default: 'domcontentloaded')
     */
    async goto(waitUntil: 'load' | 'domcontentloaded' | 'networkidle' = 'domcontentloaded') {
        await allure.step(`Navigate to ${this.url || 'base URL'}`, async () => {
            await this.page.goto(this.url, { waitUntil });
            await this.waitForPageLoad();
        });
    }

    /**
     * Wait for page to be fully loaded
     */
    async waitForPageLoad() {
        await this.page.waitForLoadState('domcontentloaded');
        await this.page.waitForLoadState('networkidle');
    }

    /**
     * Click on element with retry logic
     * @param locator - Element locator
     * @param options - Click options
     */
    async click(locator: string | Locator, options?: { timeout?: number; force?: boolean }) {
        const element = typeof locator === 'string' ? this.page.locator(locator) : locator;

        await allure.step(`Click on element: ${this.getLocatorString(locator)}`, async () => {
            await element.click(options);
        });
    }

    /**
     * Fill input field
     * @param locator - Input field locator
     * @param text - Text to fill
     */
    async fill(locator: string | Locator, text: string) {
        const element = typeof locator === 'string' ? this.page.locator(locator) : locator;

        await allure.step(`Fill "${text}" into ${this.getLocatorString(locator)}`, async () => {
            await element.clear();
            await element.fill(text);
        });
    }

    /**
     * Get text from element
     * @param locator - Element locator
     * @returns Text content
     */
    async getText(locator: string | Locator): Promise<string> {
        const element = typeof locator === 'string' ? this.page.locator(locator) : locator;
        return await element.textContent() || '';
    }

    /**
     * Check if element is visible
     * @param locator - Element locator
     * @param timeout - Maximum wait time in milliseconds
     * @returns True if visible, false otherwise
     */
    async isVisible(locator: string | Locator, timeout: number = 5000): Promise<boolean> {
        const element = typeof locator === 'string' ? this.page.locator(locator) : locator;

        try {
            await element.waitFor({ state: 'visible', timeout });
            return true;
        } catch {
            return false;
        }
    }

    /**
     * Wait for element to be in specific state
     * @param locator - Element locator
     * @param state - Expected state (visible, hidden, attached, detached)
     * @param timeout - Maximum wait time
     */
    async waitForElement(
        locator: string | Locator,
        state: 'visible' | 'hidden' | 'attached' | 'detached' = 'visible',
        timeout?: number
    ) {
        const element = typeof locator === 'string' ? this.page.locator(locator) : locator;
        await element.waitFor({ state, timeout });
    }

    /**
     * Take screenshot
     * @param name - Screenshot name
     */
    async takeScreenshot(name: string) {
        await allure.step(`Take screenshot: ${name}`, async () => {
            const screenshot = await this.page.screenshot({ fullPage: true });
            await allure.attachment(name, screenshot, 'image/png');
        });
    }

    /**
     * Attach page HTML to Allure report
     * @param name - Attachment name
     */
    async attachHTML(name: string = 'Page HTML') {
        await allure.step(`Attach HTML: ${name}`, async () => {
            const html = await this.page.content();
            await allure.attachment(name, html, 'text/html');
        });
    }

    /**
     * Reload current page
     */
    async reload() {
        await this.page.reload();
        await this.waitForPageLoad();
    }

    /**
     * Get current URL
     * @returns Current page URL
     */
    getCurrentUrl(): string {
        return this.page.url();
    }

    /**
     * Assert page title matches pattern
     * @param pattern - Regex or string pattern
     */
    async assertTitle(pattern: RegExp | string) {
        await expect(this.page).toHaveTitle(pattern);
    }

    /**
     * Assert current URL matches pattern
     * @param pattern - Regex or string pattern
     */
    async assertUrl(pattern: RegExp | string) {
        await expect(this.page).toHaveURL(pattern);
    }

    /**
     * Get locator string for logging
     * @param locator - Locator object or string
     * @returns String representation
     */
    private getLocatorString(locator: string | Locator): string {
        return typeof locator === 'string' ? locator : locator.toString();
    }
}