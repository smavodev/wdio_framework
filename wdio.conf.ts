import { Config } from './utils/config';
import { Logger } from './utils/winston.logger';

export const config: WebdriverIO.Config = {
    //
    // ====================
    // Runner Configuration
    // ====================
    runner: 'local',
    tsConfigPath: './tsconfig.json',

    //
    // ==================
    // Specify Test Files
    // ==================
    specs: [
        './test/specs/saucedemo/**/*.ts'
    ],
    // Patterns to exclude.
    exclude: [
        './test/specs/test.e2e.ts' // Old test file
    ],

    //
    // ============
    // Capabilities
    // ============
    maxInstances: Config.maxInstances,
    capabilities: [{
        browserName: Config.browser,
        'goog:chromeOptions': {
            args: Config.headless ? ['--headless', '--disable-gpu'] : ['--start-maximized']
        }
    }],

    //
    // ===================
    // Test Configurations
    // ===================
    logLevel: 'info',
    bail: 0,
    baseUrl: Config.baseUrl,
    waitforTimeout: Config.defaultTimeout,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    // Framework you want to run your specs with.
    framework: 'mocha',

    // Test reporter for stdout.
    reporters: [
        'spec',
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: false,
            useCucumberStepReporter: false,
            addConsoleLogs: true
        }]
    ],

    // Options to be passed to Mocha.
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000,
        retries: Config.retryCount  // Retry failed tests
    },

    //
    // =====
    // Hooks
    // =====

    /**
     * Gets executed once before all workers get launched.
     */
    onPrepare: function (config, capabilities) {
        Logger.info('='.repeat(80), 'WDIO');
        Logger.info('Starting WebdriverIO Test Suite', 'WDIO');
        Logger.info(`Base URL: ${Config.baseUrl}`, 'WDIO');
        Logger.info(`Browser: ${Config.browser}`, 'WDIO');
        Logger.info(`Max Instances: ${Config.maxInstances}`, 'WDIO');
        Logger.info(`Log Level: ${Config.logLevel}`, 'WDIO');
        Logger.info('='.repeat(80), 'WDIO');
    },

    /**
     * Gets executed before test execution begins.
     */
    before: function (capabilities, specs) {
        Logger.info(`Starting test file: ${specs[0]}`, 'WDIO');
    },

    /**
     * Runs before a WebdriverIO command gets executed.
     */
    beforeCommand: function (commandName, args) {
        // Only log important commands to avoid noise
        const importantCommands = ['url', 'click', 'setValue', 'getText'];
        if (importantCommands.includes(commandName)) {
            Logger.debug(`Command: ${commandName}`, 'WDIO');
        }
    },

    /**
     * Gets executed just before initialising the webdriver session and test framework.
     */
    beforeSession: function (config, capabilities, specs) {
        Logger.debug('Initializing browser session', 'WDIO');
    },

    /**
     * Hook that gets executed before the suite starts
     */
    beforeSuite: function (suite) {
        Logger.info(`\n${'='.repeat(80)}`, 'Suite');
        Logger.info(`Suite: ${suite.title}`, 'Suite');
        Logger.info('='.repeat(80), 'Suite');
    },

    /**
     * Function to be executed before a test (in Mocha/Jasmine).
     */
    beforeTest: function (test, context) {
        Logger.info(`\nTest: ${test.title}`, 'Test');
    },

    /**
     * Hook that gets executed _after_ a hook within the suite ends.
     */
    afterTest: async function (test, context, { error, result, duration, passed, retries }) {
        if (!passed) {
            // Take screenshot on failure
            const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
            const testName = test.title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
            const filename = `./screenshots/FAILED_${testName}_${timestamp}.png`;

            Logger.error(`Test failed: ${test.title}`, 'Test');
            Logger.info(`Taking failure screenshot: ${filename}`, 'Test');

            await browser.saveScreenshot(filename);

            // Attach screenshot to Allure report
            if (global.allure) {
                const screenshot = await browser.takeScreenshot();
                global.allure.addAttachment('Failure Screenshot', Buffer.from(screenshot, 'base64'), 'image/png');
            }
        } else {
            Logger.step(`Test passed: ${test.title} (${duration}ms)`);
        }
    },

    /**
     * Hook that gets executed after the suite has ended
     */
    afterSuite: function (suite) {
        Logger.info(`Suite completed: ${suite.title}`, 'Suite');
        Logger.info('='.repeat(80), 'Suite');
    },

    /**
     * Gets executed after all tests are done.
     */
    after: function (result, capabilities, specs) {
        Logger.info(`Completed test file: ${specs[0]}`, 'WDIO');
    },

    /**
     * Gets executed after all workers got shut down and the process is about to exit.
     */
    onComplete: function (exitCode, config, capabilities, results) {
        Logger.info('\n' + '='.repeat(80), 'WDIO');
        Logger.info('Test Execution Complete', 'WDIO');
        Logger.info(`Exit Code: ${exitCode}`, 'WDIO');
        Logger.info('='.repeat(80), 'WDIO');
    }
}
