import { browser } from '@wdio/globals';
import { Config } from '../utils/config';
import { Logger } from '../utils/winston.logger';
import { WaitHelper } from '../utils/wait.helper';
import { FrameworkError, PageLoadError } from '../utils/errors';

/**
 * Base page object containing all methods, selectors and functionality
 * that is shared across all page objects
 */
export default class Page {
    /**
     * Opens a sub page of the page
     * @param path path of the sub page (e.g. /path/to/page.html)
     */
    public async open(path: string = ''): Promise<void> {
        try {
            const url = `${Config.baseUrl}/${path}`;
            Logger.info(`Opening URL: ${url}`, 'Page');
            await browser.url(url);
            await this.waitForPageLoad();
        } catch (error) {
            throw new PageLoadError(`${Config.baseUrl}/${path}`, error as Error);
        }
    }

    /**
     * Wait for page to be fully loaded
     */
    public async waitForPageLoad(): Promise<void> {
        await browser.waitUntil(
            async () => {
                const state = await browser.execute(() => document.readyState);
                return state === 'complete';
            },
            {
                timeout: Config.pageLoadTimeout,
                timeoutMsg: 'Page did not load completely'
            }
        );
        Logger.debug('Page loaded completely', 'Page');
    }

    /**
     * Get current page URL
     */
    public async getCurrentUrl(): Promise<string> {
        const url = await browser.getUrl();
        Logger.debug(`Current URL: ${url}`, 'Page');
        return url;
    }

    /**
     * Get page title
     */
    public async getTitle(): Promise<string> {
        const title = await browser.getTitle();
        Logger.debug(`Page title: ${title}`, 'Page');
        return title;
    }

    /**
     * Take screenshot with descriptive name
     * @param name - Screenshot name
     */
    public async takeScreenshot(name: string): Promise<void> {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const filename = `./screenshots/${name}_${timestamp}.png`;

        Logger.info(`Taking screenshot: ${filename}`, 'Page');
        await browser.saveScreenshot(filename);
    }

    /**
     * Scroll to element
     * @param element - Element to scroll to
     */
    public async scrollToElement(element: any): Promise<void> {
        try {
            Logger.debug('Scrolling to element', 'Page');
            await element.scrollIntoView();
        } catch (error) {
            throw new FrameworkError('Failed to scroll to element', 'Page', error as Error);
        }
    }

    /**
     * Refresh the page
     */
    public async refresh(): Promise<void> {
        Logger.info('Refreshing page', 'Page');
        await browser.refresh();
        await this.waitForPageLoad();
    }

    /**
     * Navigate back
     */
    public async goBack(): Promise<void> {
        Logger.info('Navigating back', 'Page');
        await browser.back();
        await this.waitForPageLoad();
    }

    /**
     * Wait and click element
     * @param element - Element to click
     */
    public async clickElement(element: any): Promise<void> {
        try {
            await WaitHelper.waitForClickable(element);
            Logger.action('Clicking element');
            await element.click();
        } catch (error) {
            throw new FrameworkError('Failed to click element', 'Page', error as Error);
        }
    }

    /**
     * Wait and set value to input
     * @param element - Input element
     * @param value - Value to set
     */
    public async setInputValue(element: any, value: string): Promise<void> {
        try {
            await WaitHelper.waitForDisplayed(element);
            Logger.action(`Setting input value: ${value}`);
            await element.setValue(value);
        } catch (error) {
            throw new FrameworkError('Failed to set input value', 'Page', error as Error);
        }
    }

    /**
     * Clear and set value
     * @param element - Input element
     * @param value - Value to set
     */
    public async clearAndSetValue(element: any, value: string): Promise<void> {
        try {
            await WaitHelper.waitForDisplayed(element);
            await element.clearValue();
            Logger.action(`Clearing and setting value: ${value}`);
            await element.setValue(value);
        } catch (error) {
            throw new FrameworkError('Failed to clear and set value', 'Page', error as Error);
        }
    }

    /**
     * Get element text
     * @param element - Element to get text from
     */
    public async getElementText(element: any): Promise<string> {
        try {
            await WaitHelper.waitForDisplayed(element);
            const text = await element.getText();
            Logger.debug(`Element text: ${text}`, 'Page');
            return text;
        } catch (error) {
            throw new FrameworkError('Failed to get element text', 'Page', error as Error);
        }
    }

    /**
     * Check if element is displayed
     * @param element - Element to check
     */
    public async isElementDisplayed(element: any): Promise<boolean> {
        try {
            const isDisplayed = await element.isDisplayed();
            Logger.debug(`Element displayed: ${isDisplayed}`, 'Page');
            return isDisplayed;
        } catch (error) {
            Logger.debug('Element not displayed', 'Page');
            return false;
        }
    }

    /**
     * Wait for element and check if it exists
     * @param element - Element to check
     */
    public async waitAndCheckExists(element: any): Promise<boolean> {
        try {
            await WaitHelper.waitForExist(element, 5000);
            return true;
        } catch (error) {
            return false;
        }
    }
}

