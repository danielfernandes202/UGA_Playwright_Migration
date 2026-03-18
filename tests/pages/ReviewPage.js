// FILE: tests/pages/ReviewPage.js
const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class ReviewPage extends BasePage {
  constructor(page) {
    super(page);

    this.pageTitle = page.locator("//span[.='Review and submit']");

    // Review sections
    this.reviewName = page.locator("(//dt[text()='Legal name']/../dd)[1]");
    this.reviewPreferredName = page.locator("(//dt[text()='Preferred first name']/../dd)[1]");
    this.reviewDOB = page.locator("(//dt[text()='Date of birth']/../dd)[1]");
    this.reviewEmail = page.locator("(//dt[text()='Email']/../dd)[1]");
    this.reviewPhone = page.locator("(//dt[text()='Phone']/../dd)[1]");
    this.reviewMobile = page.locator("(//dt[text()='Mobile']/../dd)[1]");
    this.reviewLegalSex = page.locator("(//dt[text()='Legal sex']/../dd)[1]");
    this.reviewPrimaryLang = page.locator("(//dt[text()='Primary language']/../dd)[1]");
    this.reviewAddress = page.locator("(//dt[text()='Home address']/../dd)[1]");
    this.reviewCitizenship = page.locator("(//dt[text()='Citizenship']/../dd)[1]");
    this.reviewSSN = page.locator("(//dt[text()='Social security number']/../dd)[1]");

    // Program review
    this.reviewProgram = page.locator("//dt[text()='Program']/following-sibling::dd");
    this.reviewLocation = page.locator("(//dt[text()='Location']/../dd)[1]");
    this.reviewStartTerm = page.locator("(//dt[text()='Start term']/../dd)[1]");

    // Review buttons
    this.editMyInfoLink = page.locator("(//a[text()=' Edit '])[1]");
    this.editMyProgramLink = page.locator("(//a[text()=' Edit '])[2]");
    this.editMySchoolsLink = page.locator("(//a[text()=' Edit '])[3]");

    // College readiness
    this.collegeReadinessCert = page.locator("//input[@id='college_readiness_cert_checkbox']");
    this.collegeReadinessTextarea = page.locator("//textarea[@id='college_readiness_cert_textarea']");

    // Acknowledgement
    this.acknowledgeCheckbox = page.locator("//input[@id='review_acknowledgement_checkbox']");

    // QTR Check
    this.qtrAlertPresent = page.locator("//div[@data-cy='review-qtr-message']");

    // Application fee
    this.payLaterBtn = page.locator("//button[.=' Pay later ']");
    this.payNowBtn = page.locator("//button[.=' Pay now ']");
    this.submitBtn = page.locator("//button[.=' Submit application ']");
    this.feeWaiverYes = page.locator("(//div[@data-cy='review-submit-fee-waiver-group']//div[@role='radio'])[1]");
    this.feeWaiverNo = page.locator("(//div[@data-cy='review-submit-fee-waiver-group']//div[@role='radio'])[2]");
    this.continueBtn = page.locator("//button[.=' Continue ']");
    this.saveBtn = page.locator("//button[@data-cy='up-app-desktop-footer-save-button']");
  }

  async validateReviewPage() {
    await expect(this.pageTitle).toBeVisible();
    console.log('Review and submit page is displayed.');
  }

  /**
   * Get all review data as an object
   */
  async getReviewData() {
    const reviewData = {};
    const fields = [
      { key: 'legalName', locator: this.reviewName },
      { key: 'preferredName', locator: this.reviewPreferredName },
      { key: 'dob', locator: this.reviewDOB },
      { key: 'email', locator: this.reviewEmail },
      { key: 'phone', locator: this.reviewPhone },
      { key: 'legalSex', locator: this.reviewLegalSex },
      { key: 'primaryLang', locator: this.reviewPrimaryLang },
    ];

    for (const field of fields) {
      try {
        reviewData[field.key] = (await field.locator.textContent())?.trim();
      } catch (e) {
        reviewData[field.key] = '';
      }
    }

    console.log('Review data:', reviewData);
    return reviewData;
  }

  /**
   * Complete acknowledgement
   */
  async completeAcknowledgement() {
    await this.acknowledgeCheckbox.scrollIntoViewIfNeeded();
    await this.acknowledgeCheckbox.click({ force: true });
  }

  /**
   * Fill college readiness certification
   */
  async fillCollegeReadinessCert() {
    if (await this.collegeReadinessCert.isVisible()) {
      await this.collegeReadinessCert.click({ force: true });
      if (await this.collegeReadinessTextarea.isVisible()) {
        await this.collegeReadinessTextarea.fill('I certify that I am ready for college-level work.');
      }
    }
  }

  /**
   * Check QTR alert presence
   */
  async checkQTRAlert() {
    const isVisible = await this.qtrAlertPresent.isVisible();
    console.log(`QTR Alert is ${isVisible ? 'present' : 'not present'}`);
    return isVisible;
  }

  /**
   * Pay later option
   */
  async payLater() {
    await this.payLaterBtn.scrollIntoViewIfNeeded();
    await this.payLaterBtn.click();
  }

  /**
   * Submit the application
   */
  async submitApplication() {
    await this.submitBtn.scrollIntoViewIfNeeded();
    await this.submitBtn.click();
  }

  /**
   * Save the page
   */
  async savePage() {
    await this.saveBtn.scrollIntoViewIfNeeded();
    await this.saveBtn.click();
  }
}

module.exports = { ReviewPage };
