import * as fs from 'fs';
import * as path from 'path';
import { Logger } from '../utils/winston.logger';
import { TestDataError } from '../utils/errors';
import { User, UsersData, UserType } from '../types/test-data.types';

/**
 * Test data loader utility to load data from various sources
 */
export class TestDataLoader {
    private static dataCache: Map<string, any> = new Map();

    /**
     * Load data from JSON file
     * @param fileName - Name of the JSON file (without path)
     * @param useCache - Whether to use cached data
     */
    static loadFromJson<T>(fileName: string, useCache: boolean = true): T {
        const cacheKey = `json_${fileName}`;

        // Check cache first
        if (useCache && this.dataCache.has(cacheKey)) {
            Logger.debug(`Loading data from cache: ${fileName}`, 'TestDataLoader');
            return this.dataCache.get(cacheKey) as T;
        }

        try {
            const filePath = path.resolve(process.cwd(), 'test-data', fileName);
            Logger.debug(`Loading data from file: ${filePath}`, 'TestDataLoader');

            const rawData = fs.readFileSync(filePath, 'utf-8');
            const data = JSON.parse(rawData) as T;

            // Cache the data
            if (useCache) {
                this.dataCache.set(cacheKey, data);
            }

            Logger.debug(`Successfully loaded data from ${fileName}`, 'TestDataLoader');
            return data;
        } catch (error) {
            const errorMessage = `Failed to load data from ${fileName}`;
            Logger.error(errorMessage, 'TestDataLoader', error as Error);
            throw new TestDataError(errorMessage, error as Error);
        }
    }

    /**
     * Load data from direct object
     * @param data - Data object
     */
    static loadFromObject<T>(data: T): T {
        Logger.debug('Loading data from direct object', 'TestDataLoader');
        return data;
    }

    /**
     * Load data and apply overrides
     * @param baseData - Base data object
     * @param overrides - Properties to override
     */
    static applyOverrides<T extends Record<string, any>>(
        baseData: T,
        overrides: Partial<T>
    ): T {
        Logger.debug(`Applying overrides to data: ${JSON.stringify(overrides)}`, 'TestDataLoader');
        return { ...baseData, ...overrides };
    }

    /**
     * Get specific user data from users.json
     * @param userType - 'valid' or 'invalid'
     * @param userName - Name of the user
     */
    static getUser(userType: UserType, userName: string): User {
        const users = this.loadFromJson<UsersData>('users.json');

        if (!users[userType] || !users[userType][userName]) {
            const availableUsers = Object.keys(users[userType] || {}).join(', ');
            throw new TestDataError(
                `User not found: ${userType}.${userName}. Available users: ${availableUsers}`
            );
        }

        Logger.debug(`Retrieved user: ${userType}.${userName}`, 'TestDataLoader');
        return users[userType][userName];
    }

    /**
     * Get all valid users
     */
    static getValidUsers(): Record<string, User> {
        const users = this.loadFromJson<UsersData>('users.json');
        return users.valid;
    }

    /**
     * Get all invalid users
     */
    static getInvalidUsers(): Record<string, User> {
        const users = this.loadFromJson<UsersData>('users.json');
        return users.invalid;
    }

    /**
     * Clear the data cache
     */
    static clearCache(): void {
        Logger.debug('Clearing test data cache', 'TestDataLoader');
        this.dataCache.clear();
    }

    /**
     * Generate random string
     * @param length - Length of the string
     */
    static randomString(length: number = 10): string {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let result = '';
        for (let i = 0; i < length; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    }

    /**
     * Generate random email
     */
    static randomEmail(): string {
        return `test_${this.randomString(8)}@example.com`;
    }

    /**
     * Generate random number
     * @param min - Minimum value
     * @param max - Maximum value
     */
    static randomNumber(min: number = 0, max: number = 100): number {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}
