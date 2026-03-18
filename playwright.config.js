// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * Playwright configuration for UG App Test Automation
 * Migrated from Selenium/TestNG
 * @see https://playwright.dev/docs/test-configuration
 */
module.exports = defineConfig({
  testDir: './tests/tests',

  /* Run tests in files in parallel */
  fullyParallel: false,

  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,

  /* Retry on CI and locally */
  //retries: 2,

  /* Single worker to maintain sequential test execution (matching original TestNG behavior) */
  workers: 1,

  /* Reporter to use */
  reporter: [['html'], ['list']],

  /* Shared settings for all the projects below */
  use: {
    /* Base URL from Config.properties */
    baseURL: 'https://apply-qa.apps.asu.edu',

    /* Headless mode: false for dev, true for CI */
    // headless: !!process.env.CI,

    /* Collect trace when retrying the failed test */
    trace: 'on-first-retry',

    /* Screenshot on failure */
    screenshot: 'only-on-failure',

    /* Video on failure */
    video: 'retain-on-failure',

    /* Default timeout for actions */
    actionTimeout: 60000,

    /* Default navigation timeout */
    navigationTimeout: 80000,
  },

  /* Global timeout for each test */
  timeout: 220000,

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
