import { expect } from '@wdio/globals';
import LoginPage from '../../../POM/saucedemo/login.page';
import InventoryPage from '../../../POM/saucedemo/inventory.page';
import { TestDataLoader } from '../../../test-data/test-data.loader';
import { Logger } from '../../../utils/winston.logger';

describe('SauceDemo - Inventory Page', () => {
    beforeEach(async () => {
        Logger.info('='.repeat(60), 'Test');

        // Login before each test
        const user = TestDataLoader.getUser('valid', 'standard_user');
        await LoginPage.open();
        await LoginPage.login(user.username, user.password);
        await InventoryPage.verifyPageLoaded();
    });

    it('should display correct page title', async () => {
        Logger.info('Test: Verify inventory page title', 'Inventory');

        // Act
        const pageTitle = await InventoryPage.getPageTitle();

        // Assert
        await expect(pageTitle).toBe('Products');
        Logger.assertion('Page title is correct: "Products"');
    });

    it('should display 6 inventory items', async () => {
        Logger.info('Test: Verify inventory item count', 'Inventory');

        // Act
        const itemCount = await InventoryPage.getInventoryItemCount();

        // Assert
        await expect(itemCount).toBe(6);
        Logger.assertion(`Verified ${itemCount} inventory items are displayed`);
    });

    it('should add item to cart and update cart badge', async () => {
        Logger.info('Test: Add item to cart', 'Inventory');

        // Act
        const initialCartCount = await InventoryPage.getCartItemCount();
        await expect(initialCartCount).toBe(0);

        await InventoryPage.addItemToCart(0);

        // Assert
        const updatedCartCount = await InventoryPage.getCartItemCount();
        await expect(updatedCartCount).toBe(1);
        Logger.assertion('Cart badge updated correctly after adding item');
    });

    it('should add multiple items to cart', async () => {
        Logger.info('Test: Add multiple items to cart', 'Inventory');

        // Act
        await InventoryPage.addItemToCart(0);
        await InventoryPage.addItemToCart(1);
        await InventoryPage.addItemToCart(2);

        // Assert
        const cartCount = await InventoryPage.getCartItemCount();
        await expect(cartCount).toBe(3);
        Logger.assertion('Successfully added 3 items to cart');
    });

    it('should display all product names', async () => {
        Logger.info('Test: Verify all product names', 'Inventory');

        // Act
        const productNames = await InventoryPage.getAllProductNames();

        // Assert
        await expect(productNames.length).toBe(6);

        // Verify some expected products
        const expectedProducts = [
            'Sauce Labs Backpack',
            'Sauce Labs Bike Light',
            'Sauce Labs Bolt T-Shirt'
        ];

        for (const expectedProduct of expectedProducts) {
            await expect(productNames).toContain(expectedProduct);
        }

        Logger.assertion(`All ${productNames.length} product names verified`);
    });

    it('should navigate to cart page', async () => {
        Logger.info('Test: Navigate to cart', 'Inventory');

        // Act
        await InventoryPage.goToCart();

        // Assert
        const currentUrl = await InventoryPage.getCurrentUrl();
        await expect(currentUrl).toContain('/cart.html');
        Logger.assertion('Successfully navigated to cart page');
    });

    it('should sort products by name (A to Z)', async () => {
        Logger.info('Test: Sort products A to Z', 'Inventory');

        // Act
        await InventoryPage.sortProducts('az');
        const productNames = await InventoryPage.getAllProductNames();

        // Assert
        const sortedNames = [...productNames].sort();
        await expect(productNames).toEqual(sortedNames);
        Logger.assertion('Products sorted correctly (A to Z)');
    });

    it('should sort products by name (Z to A)', async () => {
        Logger.info('Test: Sort products Z to A', 'Inventory');

        // Act
        await InventoryPage.sortProducts('za');
        const productNames = await InventoryPage.getAllProductNames();

        // Assert
        const sortedNames = [...productNames].sort().reverse();
        await expect(productNames).toEqual(sortedNames);
        Logger.assertion('Products sorted correctly (Z to A)');
    });

    afterEach(async () => {
        Logger.info('='.repeat(60), 'Test');
    });
});
