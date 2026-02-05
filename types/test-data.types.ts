/**
 * Type definitions for test data
 */

/**
 * User interface for test data
 */
export interface User {
    username: string;
    password: string;
    description?: string;
    expectedError?: string;
}

/**
 * Structure of users.json file
 */
export interface UsersData {
    valid: Record<string, User>;
    invalid: Record<string, User>;
}

/**
 * User type for categorization
 */
export type UserType = 'valid' | 'invalid';
