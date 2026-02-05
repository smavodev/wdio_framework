import { $ } from '@wdio/globals';
import Page from '../page';
import { Logger } from '../../utils/winston.logger';
import { WaitHelper } from '../../utils/wait.helper';

/**
 * SauceDemo Login Page Object
 */
class LoginPage extends Page {
    /**
     * Define selectors using getter methods
     */
    public get inputUsername() {
        return $('[data-test="username"]');
    }

    public get inputPassword() {
        return $('[data-test="password"]');
    }

    public get btnLogin() {
        return $('[data-test="login-button"]');
    }

    public get errorContainer() {
        return $('[data-test="error"]');
    }

    public get errorButton() {
        return $('.error-button');
    }

    /**
     * Login to SauceDemo
     * @param username - Username
     * @param password - Password
     */
    public async login(username: string, password: string): Promise<void> {
        Logger.info(`Attempting login with username: ${username}`, 'LoginPage');

        await this.clearAndSetValue(this.inputUsername, username);
        await this.clearAndSetValue(this.inputPassword, password);
        await this.clickElement(this.btnLogin);

        Logger.step('Login form submitted');
    }

    /**
     * Get error message text
     */
    public async getErrorMessage(): Promise<string> {
        await WaitHelper.waitForDisplayed(this.errorContainer);
        const errorText = await this.getElementText(this.errorContainer);
        Logger.debug(`Error message: ${errorText}`, 'LoginPage');
        return errorText;
    }

    /**
     * Check if error is displayed
     */
    public async isErrorDisplayed(): Promise<boolean> {
        return await this.isElementDisplayed(this.errorContainer);
    }

    /**
     * Close error message
     */
    public async closeError(): Promise<void> {
        if (await this.isErrorDisplayed()) {
            await this.clickElement(this.errorButton);
            Logger.action('Closed error message');
        }
    }

    /**
     * Open login page
     */
    public async open(): Promise<void> {
        await super.open('');
        Logger.info('Opened SauceDemo login page', 'LoginPage');
    }

    /**
     * Verify login page is loaded
     */
    public async verifyPageLoaded(): Promise<void> {
        await WaitHelper.waitForDisplayed(this.inputUsername);
        await WaitHelper.waitForDisplayed(this.inputPassword);
        await WaitHelper.waitForDisplayed(this.btnLogin);
        Logger.assertion('Login page loaded successfully');
    }
}

export default new LoginPage();
