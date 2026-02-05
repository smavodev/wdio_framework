import { $, $$ } from '@wdio/globals';
import Page from '../page';
import { Logger } from '../../utils/winston.logger';
import { WaitHelper } from '../../utils/wait.helper';

/**
 * SauceDemo Inventory Page Object
 */
class InventoryPage extends Page {
    /**
     * Define selectors using getter methods
     */
    public get pageTitle() {
        return $('.title');
    }

    public get inventoryContainer() {
        return $('.inventory_list');
    }

    public get inventoryItems() {
        return $$('.inventory_item');
    }

    public get shoppingCartLink() {
        return $('.shopping_cart_link');
    }

    public get shoppingCartBadge() {
        return $('.shopping_cart_badge');
    }

    public get burgerMenuButton() {
        return $('#react-burger-menu-btn');
    }

    public get sortDropdown() {
        return $('[data-test="product_sort_container"]');
    }

    /**
     * Verify inventory page is loaded
     */
    public async verifyPageLoaded(): Promise<void> {
        await WaitHelper.waitForUrlContains('/inventory.html');
        await WaitHelper.waitForDisplayed(this.pageTitle);
        await WaitHelper.waitForDisplayed(this.inventoryContainer);
        Logger.assertion('Inventory page loaded successfully');
    }

    /**
     * Get page title text
     */
    public async getPageTitle(): Promise<string> {
        const title = await this.getElementText(this.pageTitle);
        Logger.debug(`Page title: ${title}`, 'InventoryPage');
        return title;
    }

    /**
     * Get number of inventory items
     */
    public async getInventoryItemCount(): Promise<number> {
        await WaitHelper.waitForDisplayed(this.inventoryContainer);
        const items = await this.inventoryItems;
        const count = items.length;
        Logger.info(`Found ${count} inventory items`, 'InventoryPage');
        return count;
    }

    /**
     * Add item to cart by index
     * @param index - Item index (0-based)
     */
    public async addItemToCart(index: number): Promise<void> {
        const items = await this.inventoryItems;

        if (index >= items.length) {
            throw new Error(`Item index ${index} out of bounds (total items: ${items.length})`);
        }

        const addButton = await items[index].$('button');
        const itemName = await items[index].$('.inventory_item_name').getText();

        await this.clickElement(addButton);
        Logger.step(`Added item to cart: ${itemName}`);
    }

    /**
     * Get cart item count from badge
     */
    public async getCartItemCount(): Promise<number> {
        try {
            const badgeText = await this.getElementText(this.shoppingCartBadge);
            const count = parseInt(badgeText, 10);
            Logger.debug(`Cart item count: ${count}`, 'InventoryPage');
            return count;
        } catch (error) {
            Logger.debug('Cart is empty (no badge)', 'InventoryPage');
            return 0;
        }
    }

    /**
     * Click shopping cart
     */
    public async goToCart(): Promise<void> {
        await this.clickElement(this.shoppingCartLink);
        Logger.action('Navigated to shopping cart');
    }

    /**
     * Open burger menu
     */
    public async openMenu(): Promise<void> {
        await this.clickElement(this.burgerMenuButton);
        Logger.action('Opened burger menu');
    }

    /**
     * Logout from the application
     */
    public async logout(): Promise<void> {
        await this.openMenu();

        // Wait for menu to open
        const logoutLink = $('#logout_sidebar_link');
        await WaitHelper.waitForClickable(logoutLink);
        await logoutLink.click();

        Logger.step('Logged out successfully');
    }

    /**
     * Get all product names
     */
    public async getAllProductNames(): Promise<string[]> {
        await WaitHelper.waitForDisplayed(this.inventoryContainer);
        const items = await this.inventoryItems;

        const names: string[] = [];
        for (const item of items) {
            const name = await item.$('.inventory_item_name').getText();
            names.push(name);
        }

        Logger.debug(`Product names: ${names.join(', ')}`, 'InventoryPage');
        return names;
    }

    /**
     * Sort products
     * @param option - Sort option (az, za, lohi, hilo)
     */
    public async sortProducts(option: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
        const sortValues = {
            az: 'az',
            za: 'za',
            lohi: 'lohi',
            hilo: 'hilo'
        };

        await this.sortDropdown.selectByAttribute('value', sortValues[option]);
        Logger.action(`Sorted products by: ${option}`);
    }

    /**
     * Verify inventory items are displayed
     */
    public async verifyInventoryItemsDisplayed(): Promise<void> {
        const count = await this.getInventoryItemCount();

        if (count === 0) {
            throw new Error('No inventory items found');
        }

        Logger.assertion(`Verified ${count} inventory items are displayed`);
    }
}

export default new InventoryPage();
