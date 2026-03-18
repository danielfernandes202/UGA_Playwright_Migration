// FILE: tests/pages/PreviewPage.js
const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class PreviewPage extends BasePage {
  constructor(page) {
    super(page);

    this.pageTitle = page.locator("//h2[text()='Application preview']");

    // Preview data fields
    this.previewName = page.locator("(//dt[text()='Legal name']/../dd)[1]");
    this.previewPreferredName = page.locator("(//dt[text()='Preferred first name']/../dd)[1]");
    this.previewDOB = page.locator("(//dt[text()='Date of birth']/../dd)[1]");
    this.previewEmail = page.locator("(//dt[text()='Email']/../dd)[1]");
    this.previewPhone = page.locator("(//dt[text()='Phone']/../dd)[1]");
    this.previewLegalSex = page.locator("(//dt[text()='Legal sex']/../dd)[1]");

    // Buttons
    this.printBtn = page.locator("//button[text()=' Print ']");
    this.backBtn = page.locator("//a[text()=' Back ']");
  }

  async validatePreviewPage() {
    await expect(this.pageTitle).toBeVisible();
    console.log('Application preview page is displayed.');
  }

  /**
   * Get all preview data
   */
  async getPreviewData() {
    const previewData = {};
    const fields = [
      { key: 'legalName', locator: this.previewName },
      { key: 'preferredName', locator: this.previewPreferredName },
      { key: 'dob', locator: this.previewDOB },
      { key: 'email', locator: this.previewEmail },
      { key: 'phone', locator: this.previewPhone },
      { key: 'legalSex', locator: this.previewLegalSex },
    ];

    for (const field of fields) {
      try {
        previewData[field.key] = (await field.locator.textContent())?.trim();
      } catch (e) {
        previewData[field.key] = '';
      }
    }

    console.log('Preview data:', previewData);
    return previewData;
  }

  /**
   * Click Print button
   */
  async clickPrint() {
    await this.printBtn.click();
  }

  /**
   * Go back from preview
   */
  async goBack() {
    await this.backBtn.click();
  }
}

module.exports = { PreviewPage };
