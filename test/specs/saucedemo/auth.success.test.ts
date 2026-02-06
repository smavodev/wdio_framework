import { expect } from '@wdio/globals';
import LoginPage from '../../../POM/saucedemo/login.page';
import InventoryPage from '../../../POM/saucedemo/inventory.page';
import { TestDataLoader } from '../../../test-data/test-data.loader';
import { Logger } from '../../../utils/winston.logger';

describe('SauceDemo - Successful Authentication', () => {
    beforeEach(async () => {
        Logger.info('='.repeat(60), 'Test');
        await LoginPage.open();
        await LoginPage.verifyPageLoaded();
    });

    it('should login successfully with standard_user', async () => {
        // Arrange
        const user = TestDataLoader.getUser('valid', 'standard_user');
        Logger.info(`Test: Login with ${user.username}`, 'AuthSuccess');

        // Act
        await LoginPage.login(user.username, user.password);

        // Assert
        await InventoryPage.verifyPageLoaded();

        const pageTitle = await InventoryPage.getPageTitle();
        await expect(pageTitle).toBe('Products');
        Logger.assertion('Successfully logged in and redirected to inventory page');

        // Verify inventory items are displayed
        await InventoryPage.verifyInventoryItemsDisplayed();
        const itemCount = await InventoryPage.getInventoryItemCount();
        await expect(itemCount).toBeGreaterThan(0);
        Logger.assertion(`Verified ${itemCount} products are displayed`);

        await browser.saveScreenshot('./screenshots/1_Products_displayed.png')
        await browser.pause(2000)
    });

    it('should login successfully with performance_glitch_user', async () => {
        // Arrange
        const user = TestDataLoader.getUser('valid', 'performance_glitch_user');
        Logger.info(`Test: Login with ${user.username}`, 'AuthSuccess');

        // Act
        await LoginPage.login(user.username, user.password);

        // Assert
        await InventoryPage.verifyPageLoaded();
        Logger.assertion('Performance glitch user logged in successfully');

        await browser.saveScreenshot('./screenshots/2_Products_displayed.png')
        await browser.pause(2000)
    });

    it('should display all product names after successful login', async () => {
        // Arrange
        const user = TestDataLoader.getUser('valid', 'standard_user');
        Logger.info('Test: Verify product names are displayed', 'AuthSuccess');

        // Act
        await LoginPage.login(user.username, user.password);
        await InventoryPage.verifyPageLoaded();

        // Assert
        const productNames = await InventoryPage.getAllProductNames();
        await expect(productNames.length).toBeGreaterThan(0);

        Logger.info(`Products found: ${productNames.join(', ')}`, 'AuthSuccess');
        Logger.assertion(`Verified ${productNames.length} product names are displayed`);

        await browser.saveScreenshot('./screenshots/3_Products_displayed.png')
        await browser.pause(2000)
    });

    it('should be able to logout after successful login', async () => {
        // Arrange
        const user = TestDataLoader.getUser('valid', 'standard_user');
        Logger.info('Test: Login and logout flow', 'AuthSuccess');

        // Act
        await LoginPage.login(user.username, user.password);
        await InventoryPage.verifyPageLoaded();
        await InventoryPage.logout();

        // Assert
        await LoginPage.verifyPageLoaded();
        Logger.assertion('Successfully logged out and returned to login page');

        await browser.saveScreenshot('./screenshots/4_Products_displayed.png')
        await browser.pause(2000)
    });

    afterEach(async () => {
        Logger.info('='.repeat(60), 'Test');
    });
});
