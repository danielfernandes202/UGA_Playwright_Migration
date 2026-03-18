// FILE: tests/pages/PostAppSubmissionDashboardPage.js
const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class PostAppSubmissionDashboardPage extends BasePage {
  constructor(page) {
    super(page);

    this.pageTitle = page.locator("//h1[text()='Application submitted!']");
    this.postDashboard = page.locator("//div[@data-cy='post-app-dashboard']");
    this.qtrAlert = page.locator("//div[@data-cy='post-app-dashboard-qtr-alert']");
    this.previewLink = page.locator("//a[text()=' Preview ']");
    this.printBtn = page.locator("//a[text()='Print']");
    this.appStatus = page.locator("//span[@data-cy='post-app-dashboard-app-status']");

    // Fee payment
    this.payNow = page.locator("//a[text()=' Pay application fee now ']");
    this.feeWaiverStatus = page.locator("//span[@data-cy='post-app-dashboard-fee-waiver-status']");

    // Program info
    this.programName = page.locator("//div[@data-cy='post-app-dashboard-program-name']");
    this.locationName = page.locator("//div[@data-cy='post-app-dashboard-location-name']");
    this.startTerm = page.locator("//div[@data-cy='post-app-dashboard-start-term']");
  }

  async validatePostDashboard() {
    await this.waitForProgressbarToDisappear();
    await expect(this.postDashboard).toBeVisible();
    console.log('Post-App Submission Dashboard is displayed.');
  }

  /**
   * Check QTR alert presence for AZ Online
   */
  async checkQTRAlertPresence() {
    const isVisible = await this.qtrAlert.isVisible();
    console.log(`QTR Alert on post-dashboard: ${isVisible ? 'Present' : 'Not present'}`);
    return isVisible;
  }

  /**
   * Navigate to preview page
   */
  async goToPreview() {
    await this.previewLink.click();
  }

  /**
   * Get submitted application details
   */
  async getSubmittedDetails() {
    const details = {
      status: await this.appStatus.textContent().catch(() => ''),
      program: await this.programName.textContent().catch(() => ''),
      location: await this.locationName.textContent().catch(() => ''),
      startTerm: await this.startTerm.textContent().catch(() => ''),
    };
    console.log('Submitted details:', details);
    return details;
  }
}

module.exports = { PostAppSubmissionDashboardPage };
