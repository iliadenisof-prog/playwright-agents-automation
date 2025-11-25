// src/pages/components/NotificationComponent.ts
import { Page, Locator, expect } from '@playwright/test';
import * as allure from 'allure-js-commons';

/**
 * NotificationComponent - Reusable component for toast notifications
 * ELITEA uses notifications for various events
 */
export class NotificationComponent {
    readonly page: Page;
    readonly notificationBell: Locator;
    readonly notificationDropdown: Locator;
    readonly notificationItems: Locator;
    readonly toastNotification: Locator;
    readonly closeNotificationButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.notificationBell = page.locator('[data-testid="notifications-bell"], [aria-label*="notification"]');
        this.notificationDropdown = page.locator('[data-testid="notification-dropdown"], .notification-panel');
        this.notificationItems = page.locator('[data-testid="notification-item"], .notification-item');
        this.toastNotification = page.locator('[role="alert"], .toast, .notification-toast');
        this.closeNotificationButton = page.locator('button[aria-label="Close notification"], .toast-close');
    }

    /**
     * Open notifications panel
     */
    async openNotifications() {
        await allure.step('Open notifications', async () => {
            await this.notificationBell.click();
            await this.notificationDropdown.waitFor({ state: 'visible' });
        });
    }

    /**
     * Get success toast message
     */
    async getSuccessMessage(): Promise<string> {
        const toast = this.toastNotification.filter({ hasText: /success|created|updated|saved/i });
        return await toast.textContent() || '';
    }

    /**
     * Get error toast message
     */
    async getErrorMessage(): Promise<string> {
        const toast = this.toastNotification.filter({ hasText: /error|fail|invalid/i });
        return await toast.textContent() || '';
    }

    /**
     * Wait for notification to appear
     * @param type - 'success' or 'error'
     * @param timeout - Max wait time in ms
     */
    async waitForNotification(type: 'success' | 'error', timeout: number = 5000) {
        await allure.step(`Wait for ${type} notification`, async () => {
            const pattern = type === 'success'
                ? /success|created|updated|saved/i
                : /error|fail|invalid/i;

            const toast = this.toastNotification.filter({ hasText: pattern });
            await toast.waitFor({ state: 'visible', timeout });
        });
    }

    /**
     * Wait for success message notification
     * @param timeout - Max wait time in ms
     */
    async waitForSuccessMessage(timeout: number = 5000) {
        await this.waitForNotification('success', timeout);
    }

    /**
     * Wait for error message notification
     * @param timeout - Max wait time in ms
     */
    async waitForErrorMessage(timeout: number = 5000) {
        await this.waitForNotification('error', timeout);
    }

    /**
     * Close notification toast
     */
    async closeNotification() {
        await this.closeNotificationButton.click();
    }

    /**
     * Assert notification is visible
     * @param messagePattern - Expected message pattern
     */
    async assertNotificationVisible(messagePattern: RegExp) {
        const toast = this.toastNotification.filter({ hasText: messagePattern });
        await expect(toast).toBeVisible();
    }

    /**
     * Get notification count from bell
     */
    async getNotificationCount(): Promise<number> {
        const badge = this.notificationBell.locator('.badge, .count');
        const countText = await badge.textContent();
        return parseInt(countText || '0', 10);
    }
}