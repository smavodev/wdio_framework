import { config as dotenvConfig } from 'dotenv';
import * as path from 'path';

// Load environment variables from .env file
dotenvConfig({ path: path.resolve(process.cwd(), '.env') });

/**
 * Configuration utility to access environment variables with type safety and defaults
 */
export class Config {
    /**
     * Get the base URL for the application
     */
    static get baseUrl(): string {
        return process.env.BASE_URL || 'https://www.saucedemo.com';
    }

    /**
     * Get default timeout in milliseconds
     */
    static get defaultTimeout(): number {
        return parseInt(process.env.DEFAULT_TIMEOUT || '10000', 10);
    }

    /**
     * Get explicit timeout for specific waits
     */
    static get explicitTimeout(): number {
        return parseInt(process.env.EXPLICIT_TIMEOUT || '15000', 10);
    }

    /**
     * Get page load timeout
     */
    static get pageLoadTimeout(): number {
        return parseInt(process.env.PAGE_LOAD_TIMEOUT || '30000', 10);
    }

    /**
     * Get log level (debug, info, warn, error)
     */
    static get logLevel(): string {
        return process.env.LOG_LEVEL || 'info';
    }

    /**
     * Check if browser should run in headless mode
     */
    static get headless(): boolean {
        return process.env.HEADLESS === 'true';
    }

    /**
     * Get browser name
     */
    static get browser(): string {
        return process.env.BROWSER || 'chrome';
    }

    /**
     * Get max instances for parallel execution
     */
    static get maxInstances(): number {
        return parseInt(process.env.MAX_INSTANCES || '1', 10);
    }

    /**
     * Get retry count for failed tests
     */
    static get retryCount(): number {
        return parseInt(process.env.RETRY_COUNT || '2', 10);
    }

    /**
     * Check if running in CI environment
     */
    static get isCI(): boolean {
        return process.env.CI === 'true';
    }
}

