/**
 * Custom error classes for better error handling and debugging
 */

/**
 * Base framework error class
 */
export class FrameworkError extends Error {
    constructor(message: string, public context?: string, public originalError?: Error) {
        super(message);
        this.name = 'FrameworkError';

        if (originalError) {
            this.stack = `${this.stack}\nCaused by: ${originalError.stack}`;
        }
    }
}

/**
 * Error thrown when an element is not found
 */
export class ElementNotFoundError extends FrameworkError {
    constructor(selector: string, originalError?: Error) {
        super(`Element not found: ${selector}`, 'ElementNotFoundError', originalError);
        this.name = 'ElementNotFoundError';
    }
}

/**
 * Error thrown when a timeout occurs
 */
export class TimeoutError extends FrameworkError {
    constructor(message: string, timeout: number, originalError?: Error) {
        super(`${message} (timeout: ${timeout}ms)`, 'TimeoutError', originalError);
        this.name = 'TimeoutError';
    }
}

/**
 * Error thrown when page load fails
 */
export class PageLoadError extends FrameworkError {
    constructor(url: string, originalError?: Error) {
        super(`Failed to load page: ${url}`, 'PageLoadError', originalError);
        this.name = 'PageLoadError';
    }
}

/**
 * Error thrown when test data operations fail
 */
export class TestDataError extends FrameworkError {
    constructor(message: string, originalError?: Error) {
        super(message, 'TestDataError', originalError);
        this.name = 'TestDataError';
    }
}
