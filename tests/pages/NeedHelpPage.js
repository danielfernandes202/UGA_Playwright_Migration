// FILE: tests/pages/NeedHelpPage.js
const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class NeedHelpPage extends BasePage {
  constructor(page) {
    super(page);

    this.needHelpBtn = page.locator("//a[text()=' Need help? ']");
    this.needHelpTitle = page.locator("//h2[text()='Need help?']");
    this.needHelpTitleF1 = page.locator("//h2[text()='Need help?']");
    this.floatingNeedHelpBtn = page.locator("//button[@data-cy='floating-need-help-button']");
    this.needHelpFooterTitle = page.locator("//h2[text()='Need help?']");

    // Request options
    this.supportRadios = page.locator("//input[@name='support-radio']");
    this.additionalComments = page.locator("//textarea[@data-cy='need-help-additional-comments']");
    this.additionalCommentsF1 = page.locator("//textarea[@data-cy='need-help-additional-comments-f1']");
    this.submitHelpRequest = page.locator("//button[@data-cy='need-help-submit-button']");
    this.submitHelpRequestF1 = page.locator("//button[@data-cy='need-help-submit-button-f1']");
    this.successMessage = page.locator("(//div[.='Your request has been sent. Please continue with your application and we will reach out to you within one to two business days.'])[2]");

    // Close buttons
    this.closeNeedHelp = page.locator("//button[@data-cy='need-help-close-button']");
    this.backBtnNeedHelpPreApp = page.locator("//button[@data-cy='need-help-back-button-preapp']");
    this.backBtnNeedHelpF1 = page.locator("//button[@data-cy='need-help-back-button-f1']");
    this.closeFloatingNeedHelp = page.locator("//button[@data-cy='floating-need-help-close-button']");

    // Phone and email links
    this.techSupportPhone = page.locator("//a[text()='855-278-5080']");
    this.enrollmentSupportPhone = page.locator("//a[text()='866-277-6589']");
    this.enrollmentEmail = page.locator("//a[text()='enrollmentonline@asu.edu']");

    // Application guide (within need help)
    this.appGuide = page.locator("(//div[@data-cy='portal-form-need-help-application-guide']//a)[3]");
  }

  /**
   * Open Need Help section
   */
  async openNeedHelp() {
    await this.needHelpBtn.scrollIntoViewIfNeeded();
    await this.needHelpBtn.click();
  }

  /**
   * Validate Need Help section is displayed
   */
  async validateNeedHelp() {
    await expect(this.needHelpTitle).toBeVisible();
    console.log('Need help? page opened successfully');
  }

  /**
   * Select a random support request option
   */
  async selectRequest() {
    const count = await this.supportRadios.count();
    const maxIndex = Math.min(count, 3);
    const randomIndex = Math.floor(Math.random() * maxIndex);
    await this.supportRadios.nth(randomIndex).click({ force: true });
    const value = await this.supportRadios.nth(randomIndex).getAttribute('value');
    console.log(`Selected Need help request option: ${value}`);
  }

  /**
   * Fill additional information
   */
  async fillAdditionalInfo(text = 'Test') {
    await this.additionalComments.scrollIntoViewIfNeeded();
    await this.additionalComments.fill(text);
  }

  /**
   * Validate phone links
   */
  async validateTechSupportPhone() {
    const href = await this.techSupportPhone.getAttribute('href');
    expect(href).toBeTruthy();
    console.log(`Technical support phone link: ${href}`);
  }

  async validateEnrollmentSupportPhone() {
    const href = await this.enrollmentSupportPhone.getAttribute('href');
    expect(href).toBeTruthy();
    console.log(`Enrollment support phone link: ${href}`);
  }

  async validateEmail() {
    const href = await this.enrollmentEmail.getAttribute('href');
    expect(href).toBeTruthy();
    console.log(`Enrollment email link: ${href}`);
  }

  /**
   * Submit help request
   */
  async submitHelpRequest() {
    await this.submitHelpRequest.scrollIntoViewIfNeeded();
    await this.submitHelpRequest.click();
  }

  /**
   * Validate help request submission
   */
  async validateHelpRequest() {
    await expect(this.successMessage).toBeVisible();
    const text = await this.successMessage.textContent();
    expect(text).toContain('Your request has been sent');
    console.log('Help request submitted successfully');
  }

  /**
   * Close Need Help
   */
  async closeNeedHelpSection() {
    await this.closeNeedHelp.scrollIntoViewIfNeeded();
    await this.closeNeedHelp.click();
  }

  /**
   * Validate Application Guide link within Need Help
   */
  async validateAppGuide() {
    await this.appGuide.scrollIntoViewIfNeeded();
    const [popup] = await Promise.all([
      this.page.waitForEvent('popup'),
      this.appGuide.click(),
    ]);
    await popup.waitForLoadState();
    console.log(`App guide URL: ${popup.url()}`);
    await popup.close();
  }
}

module.exports = { NeedHelpPage };
