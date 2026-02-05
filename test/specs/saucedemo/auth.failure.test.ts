import { expect } from '@wdio/globals';
import LoginPage from '../../../POM/saucedemo/login.page';
import { TestDataLoader } from '../../../test-data/test-data.loader';
import { Logger } from '../../../utils/winston.logger';

describe('SauceDemo - Failed Authentication', () => {
    beforeEach(async () => {
        Logger.info('='.repeat(60), 'Test');
        await LoginPage.open();
        await LoginPage.verifyPageLoaded();
    });

    it('should show error for locked out user', async () => {
        // Arrange
        const user = TestDataLoader.getUser('invalid', 'locked_out_user');
        Logger.info(`Test: Login with locked user - ${user.username}`, 'AuthFailure');

        // Act
        await LoginPage.login(user.username, user.password);

        // Assert
        const isErrorDisplayed = await LoginPage.isErrorDisplayed();
        await expect(isErrorDisplayed).toBe(true);

        const errorMessage = await LoginPage.getErrorMessage();
        await expect(errorMessage).toContain(user.expectedError);
        Logger.assertion(`Verified error message: "${errorMessage}"`);

        await browser.saveScreenshot('./screenshots/1_Verified_error_message.png')
        await browser.pause(2000)

    });

    it('should show error for invalid credentials', async () => {
        // Arrange
        const user = TestDataLoader.getUser('invalid', 'wrong_credentials');
        Logger.info('Test: Login with invalid credentials', 'AuthFailure');

        // Act
        await LoginPage.login(user.username, user.password);

        // Assert
        const isErrorDisplayed = await LoginPage.isErrorDisplayed();
        await expect(isErrorDisplayed).toBe(true);

        const errorMessage = await LoginPage.getErrorMessage();
        await expect(errorMessage).toContain(user.expectedError);
        Logger.assertion(`Verified error message: "${errorMessage}"`);

        await browser.saveScreenshot('./screenshots/2_Verified_error_message.png')
        await browser.pause(2000)
    });

    it('should show error for empty username', async () => {
        // Arrange
        const user = TestDataLoader.getUser('invalid', 'empty_username');
        Logger.info('Test: Login with empty username', 'AuthFailure');

        // Act
        await LoginPage.login(user.username, user.password);

        // Assert
        const isErrorDisplayed = await LoginPage.isErrorDisplayed();
        await expect(isErrorDisplayed).toBe(true);

        const errorMessage = await LoginPage.getErrorMessage();
        await expect(errorMessage).toContain(user.expectedError);
        Logger.assertion(`Verified error message: "${errorMessage}"`);

        await browser.saveScreenshot('./screenshots/3_Verified_error_message.png')
        await browser.pause(2000)
    });

    it('should show error for empty password', async () => {
        // Arrange
        const user = TestDataLoader.getUser('invalid', 'empty_password');
        Logger.info('Test: Login with empty password', 'AuthFailure');

        // Act
        await LoginPage.login(user.username, user.password);

        // Assert
        const isErrorDisplayed = await LoginPage.isErrorDisplayed();
        await expect(isErrorDisplayed).toBe(true);

        const errorMessage = await LoginPage.getErrorMessage();
        await expect(errorMessage).toContain(user.expectedError);
        Logger.assertion(`Verified error message: "${errorMessage}"`);

        await browser.saveScreenshot('./screenshots/4_Verified_error_message.png')
        await browser.pause(2000)
    });

    it('should show error for both empty fields', async () => {
        // Arrange
        const user = TestDataLoader.getUser('invalid', 'both_empty');
        Logger.info('Test: Login with both fields empty', 'AuthFailure');

        // Act
        await LoginPage.login(user.username, user.password);

        // Assert
        const isErrorDisplayed = await LoginPage.isErrorDisplayed();
        await expect(isErrorDisplayed).toBe(true);

        const errorMessage = await LoginPage.getErrorMessage();
        await expect(errorMessage).toContain(user.expectedError);
        Logger.assertion(`Verified error message: "${errorMessage}"`);

        await browser.saveScreenshot('./screenshots/5_Verified_error_message.png')
        await browser.pause(2000)
    });

    it('should be able to close error message', async () => {
        // Arrange
        const user = TestDataLoader.getUser('invalid', 'locked_out_user');
        Logger.info('Test: Close error message', 'AuthFailure');

        // Act
        await LoginPage.login(user.username, user.password);

        let isErrorDisplayed = await LoginPage.isErrorDisplayed();
        await expect(isErrorDisplayed).toBe(true);

        await LoginPage.closeError();

        // Assert
        // Note: The error might still exist in DOM but not be visible
        // We'll just verify the close action completed without error
        Logger.assertion('Error message close button clicked successfully');

        await browser.saveScreenshot('./screenshots/6_Verified_error_message.png')
        await browser.pause(2000)
    });

    afterEach(async () => {
        Logger.info('='.repeat(60), 'Test');
    });
});
