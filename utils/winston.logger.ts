import winston from 'winston';
import DailyRotateFile from 'winston-daily-rotate-file';
import { Config } from './config';

/**
 * Winston Logger Configuration
 * 
 * Features:
 * - Console output with colors
 * - Daily rotating file logs (14 days retention, max 20MB per file)
 * - Separate error log file
 * - JSON format for file logs (easy parsing)
 * - Human-readable format for console
 */

// Custom format for console (colorized and readable)
const consoleFormat = winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.colorize({ all: true }),
    winston.format.printf(({ timestamp, level, message, context }) => {
        const contextStr = context ? `${context}: ` : '';
        return `[${timestamp}] ${level}: ${contextStr}${message}`;
    })
);

// Custom format for files (clean text format, not JSON)
const fileFormat = winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.printf(({ timestamp, level, message, context, error, stack }) => {
        const contextStr = context ? `${context}: ` : '';
        let logLine = `[${timestamp}] ${level.toUpperCase()}: ${contextStr}${message}`;

        // Add error details if present
        if (error) logLine += ` | Error: ${error}`;
        if (stack) logLine += `\n${stack}`;

        return logLine;
    })
);

// Create Winston logger instance
const winstonLogger = winston.createLogger({
    level: Config.logLevel || 'info',
    defaultMeta: { service: 'wdio-framework' },
    transports: [
        // Console transport - colorized output
        new winston.transports.Console({
            format: consoleFormat
        }),

        // Daily rotating file transport - all logs
        new DailyRotateFile({
            filename: 'logs/test-%DATE%.log',
            datePattern: 'YYYY-MM-DD',
            maxFiles: '14d',
            maxSize: '20m',
            format: fileFormat,
            level: 'debug'
        }),

        // Error file transport - errors only
        new winston.transports.File({
            filename: 'logs/errors.log',
            level: 'error',
            format: fileFormat
        })
    ]
});

/**
 * Logger wrapper class to maintain compatibility with existing code
 * Provides the same API as the current logger
 */
export class Logger {
    /**
     * Log debug message
     */
    static debug(message: string, context?: string): void {
        winstonLogger.debug(message, { context });
    }

    /**
     * Log info message
     */
    static info(message: string, context?: string): void {
        winstonLogger.info(message, { context });
    }

    /**
     * Log warning message
     */
    static warn(message: string, context?: string): void {
        winstonLogger.warn(message, { context });
    }

    /**
     * Log error message
     */
    static error(message: string, context?: string, error?: Error): void {
        winstonLogger.error(message, {
            context,
            error: error?.message,
            stack: error?.stack
        });
    }

    /**
     * Log test step (always shown, formatted nicely)
     */
    static step(message: string): void {
        winstonLogger.info(`✓ ${message}`, { type: 'step' });
    }

    /**
     * Log test action (always shown)
     */
    static action(message: string): void {
        winstonLogger.info(`→ ${message}`, { type: 'action' });
    }

    /**
     * Log assertion (always shown)
     */
    static assertion(message: string): void {
        winstonLogger.info(`✓ ${message}`, { type: 'assertion' });
    }
}

// Export winston instance for advanced usage if needed
export { winstonLogger };
export default Logger;
