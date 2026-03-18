// FILE: tests/pages/BasePage.js
const { expect } = require('@playwright/test');

class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigate to a path (appended to baseURL from config)
   * @param {string} path
   */
  async navigate(path = '/') {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  /**
   * Wait for the loader overlay to disappear
   * Replaces: Page.waitTillLoaderDisappears()
   */
  async waitForLoaderToDisappear() {
    try {
      await this.page.locator("//div[@class='position-absolute']").waitFor({ state: 'hidden', timeout: 30000 });
    } catch (e) {
      // Loader may not appear — safe to continue
    }
  }

  /**
   * Wait for the progress bar to disappear
   * Replaces: Page.waitTillProgressbarDisappears()
   */
  async waitForProgressbarToDisappear() {
    try {
      await this.page.locator("//div[@role='progressbar']").waitFor({ state: 'hidden', timeout: 30000 });
    } catch (e) {
      // Progress bar may not appear — safe to continue
    }
  }

  /**
   * Scroll down by executing JS
   * @param {number} times - number of scroll increments
   */
  async scrollDown(times = 1) {
    for (let i = 0; i < times; i++) {
      await this.page.evaluate(() => window.scrollBy(0, 500));
    }
  }

  /**
   * Scroll up by executing JS
   * @param {number} times - number of scroll increments
   */
  async scrollUp(times = 1) {
    for (let i = 0; i < times; i++) {
      await this.page.evaluate(() => window.scrollBy(0, -500));
    }
  }

  /**
   * Scroll an element into view
   * @param {import('@playwright/test').Locator} locator
   */
  async scrollIntoView(locator) {
    await locator.scrollIntoViewIfNeeded();
  }

  /**
   * Check if an element is visible (non-throwing)
   * @param {import('@playwright/test').Locator} locator
   * @returns {Promise<boolean>}
   */
  async isVisible(locator) {
    try {
      return await locator.isVisible();
    } catch (e) {
      return false;
    }
  }

  /**
   * Get the current page URL
   * @returns {string}
   */
  getUrl() {
    return this.page.url();
  }

  /**
   * Refresh the page
   */
  async refreshPage() {
    await this.page.reload();
  }

  /**
   * Navigate back
   */
  async navigateBack() {
    await this.page.goBack();
  }

  /**
   * Generate a random number between min and max (inclusive)
   * @param {number} min
   * @param {number} max
   * @returns {number}
   */
  getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  /**
   * Generate a random email for testing
   * @param {string} domain - Default domain for email
   * @returns {string}
   */
  generateRandomEmail(domain = '@test.asu.edu') {
    const randomNumber = this.getRandomNumber(1000000, 9999999);
    return `${randomNumber}${domain}`;
  }

  /**
   * Click the Continue button (common across pages)
   */
  async clickContinue() {
    await this.page.locator("//button[.=' Continue ']").click();
  }

  /**
   * Click the Save button (common across pages)
   */
  async clickSave() {
    await this.page.locator("//button[.=' Save ']").click();
  }
  /**
   * Handle the "Accept all cookies" banner if it appears.
   */
  async handleCookieBanner() {
    const bannerButton = this.page.getByRole('button', { name: /Accept all cookies/i });
    try {
      if (await bannerButton.isVisible({ timeout: 2000 })) {
        await bannerButton.click();
        console.log('Cookie banner accepted.');
      }
    } catch (e) {
      // Banner did not appear or was not clickable
    }
  }
}

module.exports = { BasePage };
