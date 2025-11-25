// src/pages/auth/LoginPage.ts
import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '@pages/base/BasePage';
import * as allure from 'allure-js-commons';

/**
 * LoginPage - Page Object for ELITEA Keycloak authentication
 * Handles OpenID Connect login flow
 */
export class LoginPage extends BasePage {
    // Locators for Keycloak login form
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;
    readonly forgotPasswordLink: Locator;

    constructor(page: Page) {
        super(page, '/');

        // Keycloak login form locators
        this.usernameInput = page.locator('#username, input[name="username"]');
        this.passwordInput = page.locator('#password, input[name="password"]');
        this.loginButton = page.locator('button[type="submit"], input[type="submit"]');
        this.errorMessage = page.locator('.alert-error, #input-error, .kc-feedback-text');
        this.forgotPasswordLink = page.locator('a:has-text("Forgot"), a:has-text("Reset")');
    }

    /**
     * Perform login with credentials
     * @param username - User email
     * @param password - User password
     */
    async login(username: string, password: string) {
        await allure.step(`Login as ${username}`, async () => {
            await this.fill(this.usernameInput, username);
            await this.fill(this.passwordInput, password);
            await this.click(this.loginButton);

            // Wait for redirect after successful login
            await this.page.waitForURL(/.*\/(agents|chat|dashboard)/, { timeout: 10000 });
        });
    }

    /**
     * Assert login error is displayed
     * @param expectedError - Expected error message pattern
     */
    async assertLoginError(expectedError?: RegExp) {
        await expect(this.errorMessage).toBeVisible();
        if (expectedError) {
            await expect(this.errorMessage).toHaveText(expectedError);
        }
    }

    /**
     * Check if already logged in (redirect to main app)
     */
    async isAlreadyLoggedIn(): Promise<boolean> {
        const url = this.page.url();
        return !url.includes('auth.elitea.ai') && !url.includes('/login');
    }
}