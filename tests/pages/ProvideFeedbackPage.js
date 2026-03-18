// FILE: tests/pages/ProvideFeedbackPage.js
const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class ProvideFeedbackPage extends BasePage {
  constructor(page) {
    super(page);

    this.feedbackLink = page.locator("//a[.=' Provide feedback']");
    this.feedbackTitle = page.locator("//h4[text()='Rate your experience']");
    this.starRatingIcons = page.locator("//output//span[@class='b-rating-icon']");
    this.experienceTextarea = page.locator("//textarea[@data-cy='feedback-tell-about-experience']");
    this.submitFeedbackBtn = page.locator("//button[@data-cy='feedback-submit-button']");
    this.cancelBtn = page.locator("//button[@data-cy='feedback-cancel-button']");
    this.closeBtn = page.locator("//button[@data-cy='feedback-close-button']");
  }

  /**
   * Open feedback form
   */
  async openFeedback() {
    await this.feedbackLink.click();
  }

  /**
   * Rate experience with random star rating
   */
  async rateExperience() {
    await this.starRatingIcons.first().waitFor({ state: 'visible' });
    const count = await this.starRatingIcons.count();
    const randomIndex = Math.floor(Math.random() * count);
    await this.starRatingIcons.nth(randomIndex).click();
  }

  /**
   * Fill in experience text
   */
  async tellAboutExperience(text = 'Testing........') {
    await this.experienceTextarea.fill(text);
  }

  /**
   * Submit feedback
   */
  async submitFeedback() {
    await this.submitFeedbackBtn.click();
  }

  /**
   * Cancel feedback
   */
  async cancelFeedback() {
    await this.cancelBtn.click();
  }

  /**
   * Close feedback
   */
  async closeFeedback() {
    await this.closeBtn.click();
  }

  /**
   * Validate feedback form is displayed
   */
  async validateFeedback() {
    const isVisible = await this.feedbackTitle.isVisible();
    if (isVisible) {
      console.log('Feedback form opened successfully');
      await this.closeFeedback();
    } else {
      console.log('Issue in displaying the Feedback page');
    }
  }
}

module.exports = { ProvideFeedbackPage };
