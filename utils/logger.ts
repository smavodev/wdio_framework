import chalk from 'chalk';
import { Config } from './config';

/**
 * Log levels enum
 */
export enum LogLevel {
    DEBUG = 'debug',
    INFO = 'info',
    WARN = 'warn',
    ERROR = 'error'
}

/**
 * Custom logger with colorization and formatting
 */
export class Logger {
    private static logLevelPriority: Record<LogLevel, number> = {
        [LogLevel.DEBUG]: 0,
        [LogLevel.INFO]: 1,
        [LogLevel.WARN]: 2,
        [LogLevel.ERROR]: 3
    };

    /**
     * Get current timestamp formatted
     */
    private static getTimestamp(): string {
        const now = new Date();
        return now.toISOString().replace('T', ' ').substring(0, 19);
    }

    /**
     * Check if log should be printed based on configured level
     */
    private static shouldLog(level: LogLevel): boolean {
        const configuredLevel = Config.logLevel as LogLevel;
        return this.logLevelPriority[level] >= this.logLevelPriority[configuredLevel];
    }

    /**
     * Format log message with timestamp and level
     */
    private static formatMessage(level: LogLevel, message: string, context?: string): string {
        const timestamp = chalk.gray(`[${this.getTimestamp()}]`);
        const levelStr = this.getLevelString(level);
        const contextStr = context ? chalk.cyan(`[${context}]`) : '';

        return `${timestamp} ${levelStr} ${contextStr} ${message}`;
    }

    /**
     * Get colored level string
     */
    private static getLevelString(level: LogLevel): string {
        switch (level) {
            case LogLevel.DEBUG:
                return chalk.magenta('[DEBUG]');
            case LogLevel.INFO:
                return chalk.blue('[INFO]');
            case LogLevel.WARN:
                return chalk.yellow('[WARN]');
            case LogLevel.ERROR:
                return chalk.red('[ERROR]');
        }
    }

    /**
     * Log debug message
     */
    static debug(message: string, context?: string): void {
        if (this.shouldLog(LogLevel.DEBUG)) {
            console.log(this.formatMessage(LogLevel.DEBUG, message, context));
        }
    }

    /**
     * Log info message
     */
    static info(message: string, context?: string): void {
        if (this.shouldLog(LogLevel.INFO)) {
            console.log(this.formatMessage(LogLevel.INFO, message, context));
        }
    }

    /**
     * Log warning message
     */
    static warn(message: string, context?: string): void {
        if (this.shouldLog(LogLevel.WARN)) {
            console.warn(this.formatMessage(LogLevel.WARN, message, context));
        }
    }

    /**
     * Log error message
     */
    static error(message: string, context?: string, error?: Error): void {
        if (this.shouldLog(LogLevel.ERROR)) {
            console.error(this.formatMessage(LogLevel.ERROR, message, context));
            if (error) {
                console.error(chalk.red(error.stack || error.message));
            }
        }
    }

    /**
     * Log test step (always shown, formatted nicely)
     */
    static step(message: string): void {
        console.log(chalk.green('  ✓ ') + chalk.white(message));
    }

    /**
     * Log test action (always shown)
     */
    static action(message: string): void {
        console.log(chalk.cyan('  → ') + chalk.white(message));
    }

    /**
     * Log assertion (always shown)
     */
    static assertion(message: string): void {
        console.log(chalk.blue('  ✓ ') + chalk.white(message));
    }
}
