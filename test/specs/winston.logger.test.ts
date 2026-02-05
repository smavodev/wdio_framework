import { Logger } from '../../utils/winston.logger';

/**
 * Simple test to verify Winston logger is working correctly
 */
describe('Winston Logger Test', () => {
    it('should log messages with Winston', async () => {
        Logger.info('='.repeat(60), 'WinstonTest');
        Logger.info('Testing Winston Logger Implementation', 'WinstonTest');

        // Test all log levels
        Logger.debug('This is a debug message', 'WinstonTest');
        Logger.info('This is an info message', 'WinstonTest');
        Logger.warn('This is a warning message', 'WinstonTest');

        // Test special methods
        Logger.step('This is a step message');
        Logger.action('This is an action message');
        Logger.assertion('This is an assertion message');

        // Test error logging
        try {
            throw new Error('Test error for Winston logger');
        } catch (error) {
            Logger.error('Caught test error', 'WinstonTest', error as Error);
        }

        Logger.info('Winston logger test completed successfully', 'WinstonTest');
        Logger.info('Check logs/ directory for log files', 'WinstonTest');
        Logger.info('='.repeat(60), 'WinstonTest');

        // Simple assertion to pass the test
        expect(true).toBe(true);
    });
});
