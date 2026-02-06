import { browser } from '@wdio/globals';
import { Config } from './config';
import { Logger } from './winston.logger';

/**
 * Wait helper utilities to replace hardcoded browser.pause()
 */
export class WaitHelper {
    /**
     * Wait for an element to be displayed
     * @param element - WebdriverIO element
     * @param timeout - Optional timeout in milliseconds
     * @param errorMessage - Optional custom error message
     */
    static async waitForDisplayed(
        element: WebdriverIO.Element,
        timeout: number = Config.explicitTimeout,
        errorMessage?: string
    ): Promise<void> {
        try {
            Logger.debug(`Waiting for element to be displayed (timeout: ${timeout}ms)`, 'WaitHelper');
            await element.waitForDisplayed({
                timeout,
                timeoutMsg: errorMessage || `Element not displayed after ${timeout}ms`
            });
            Logger.debug('Element is now displayed', 'WaitHelper');
        } catch (error) {
            Logger.error('Element not displayed within timeout', 'WaitHelper', error as Error);
            throw error;
        }
    }

    /**
     * Wait for an element to be clickable
     * @param element - WebdriverIO element
     * @param timeout - Optional timeout in milliseconds
     */
    static async waitForClickable(
        element: WebdriverIO.Element,
        timeout: number = Config.explicitTimeout
    ): Promise<void> {
        try {
            Logger.debug(`Waiting for element to be clickable (timeout: ${timeout}ms)`, 'WaitHelper');
            await element.waitForClickable({
                timeout,
                timeoutMsg: `Element not clickable after ${timeout}ms`
            });
            Logger.debug('Element is now clickable', 'WaitHelper');
        } catch (error) {
            Logger.error('Element not clickable within timeout', 'WaitHelper', error as Error);
            throw error;
        }
    }

    /**
     * Wait for an element to contain specific text
     * @param element - WebdriverIO element
     * @param expectedText - Text to wait for
     * @param timeout - Optional timeout in milliseconds
     */
    static async waitForText(
        element: WebdriverIO.Element,
        expectedText: string,
        timeout: number = Config.explicitTimeout
    ): Promise<void> {
        try {
            Logger.debug(`Waiting for element to contain text: "${expectedText}"`, 'WaitHelper');
            await browser.waitUntil(
                async () => {
                    const text = await element.getText();
                    return text.includes(expectedText);
                },
                {
                    timeout,
                    timeoutMsg: `Element did not contain text "${expectedText}" after ${timeout}ms`
                }
            );
            Logger.debug('Element contains expected text', 'WaitHelper');
        } catch (error) {
            Logger.error(`Element did not contain text "${expectedText}"`, 'WaitHelper', error as Error);
            throw error;
        }
    }

    /**
     * Wait for URL to contain specific string
     * @param urlPart - String that should be in the URL
     * @param timeout - Optional timeout in milliseconds
     */
    static async waitForUrlContains(
        urlPart: string,
        timeout: number = Config.explicitTimeout
    ): Promise<void> {
        try {
            Logger.debug(`Waiting for URL to contain: "${urlPart}"`, 'WaitHelper');
            await browser.waitUntil(
                async () => {
                    const currentUrl = await browser.getUrl();
                    return currentUrl.includes(urlPart);
                },
                {
                    timeout,
                    timeoutMsg: `URL did not contain "${urlPart}" after ${timeout}ms`
                }
            );
            const finalUrl = await browser.getUrl();
            Logger.debug(`URL now contains "${urlPart}": ${finalUrl}`, 'WaitHelper');
        } catch (error) {
            Logger.error(`URL did not contain "${urlPart}"`, 'WaitHelper', error as Error);
            throw error;
        }
    }

    /**
     * Wait for an element to exist in the DOM
     * @param element - WebdriverIO element
     * @param timeout - Optional timeout in milliseconds
     */
    static async waitForExist(
        element: WebdriverIO.Element,
        timeout: number = Config.explicitTimeout
    ): Promise<void> {
        try {
            Logger.debug(`Waiting for element to exist (timeout: ${timeout}ms)`, 'WaitHelper');
            await element.waitForExist({
                timeout,
                timeoutMsg: `Element does not exist after ${timeout}ms`
            });
            Logger.debug('Element exists in DOM', 'WaitHelper');
        } catch (error) {
            Logger.error('Element does not exist within timeout', 'WaitHelper', error as Error);
            throw error;
        }
    }

    /**
     * Wait for an element to disappear
     * @param element - WebdriverIO element
     * @param timeout - Optional timeout in milliseconds
     */
    static async waitForDisappear(
        element: WebdriverIO.Element,
        timeout: number = Config.explicitTimeout
    ): Promise<void> {
        try {
            Logger.debug(`Waiting for element to disappear (timeout: ${timeout}ms)`, 'WaitHelper');
            await element.waitForDisplayed({
                timeout,
                reverse: true,
                timeoutMsg: `Element still displayed after ${timeout}ms`
            });
            Logger.debug('Element has disappeared', 'WaitHelper');
        } catch (error) {
            Logger.error('Element still visible within timeout', 'WaitHelper', error as Error);
            throw error;
        }
    }

    /**
     * Retry an action with exponential backoff
     * @param action - Async function to retry
     * @param maxRetries - Maximum number of retries
     * @param initialDelay - Initial delay in milliseconds
     */
    static async retryWithBackoff<T>(
        action: () => Promise<T>,
        maxRetries: number = 3,
        initialDelay: number = 1000
    ): Promise<T> {
        let lastError: Error | undefined;

        for (let attempt = 0; attempt <= maxRetries; attempt++) {
            try {
                Logger.debug(`Attempt ${attempt + 1}/${maxRetries + 1}`, 'WaitHelper');
                return await action();
            } catch (error) {
                lastError = error as Error;

                if (attempt < maxRetries) {
                    const delay = initialDelay * Math.pow(2, attempt);
                    Logger.warn(`Attempt ${attempt + 1} failed, retrying in ${delay}ms...`, 'WaitHelper');
                    await browser.pause(delay);
                } else {
                    Logger.error(`All ${maxRetries + 1} attempts failed`, 'WaitHelper', lastError);
                }
            }
        }

        throw lastError;
    }

    /**
     * Smart pause - only use when absolutely necessary
     * Logs a warning to encourage using proper waits
     * @param milliseconds - Time to pause
     * @param reason - Reason for the pause (for debugging)
     */
    static async pause(milliseconds: number, reason?: string): Promise<void> {
        Logger.warn(
            `Using hardcoded pause for ${milliseconds}ms${reason ? `: ${reason}` : ''}. Consider using explicit waits instead.`,
            'WaitHelper'
        );
        await browser.pause(milliseconds);
    }
}
