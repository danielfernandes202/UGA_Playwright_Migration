// FILE: tests/pages/VerifyEmailPage.js
const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class VerifyEmailPage extends BasePage {
  constructor(page) {
    super(page);

    this.verifyYourEmailHeader = page.getByRole('heading', { name: 'Verify your email' });
    this.testEmail = page.locator('span.fw-bold').filter({ hasText: /@/ });
    this.loginVerifyBtn = page.getByRole('button', { name: 'Log in' });
    this.loginToContinue = page.getByRole('heading', { name: 'Log in to continue' });
    this.resendEmailBtn = page.getByRole('button', { name: 'Resend email verification' });
    this.verifyEmailAlert = page.locator('[data-testid="user-create-account-alert"]');
    this.resendEmailValidation = page.getByText('There was a problem resending the email message. Please try again later.');
    this.appDetailsSection = page.getByRole('heading', { name: 'Application details' });
  }

  /**
   * Verify email displayed matches the registered email
   */
  async verifyEmail(expectedEmail) {
    await this.waitForProgressbarToDisappear();
    await this.testEmail.waitFor({ state: 'visible', timeout: 30000 });
    const displayedEmail = await this.testEmail.textContent();
    console.log(`Displayed email: ${displayedEmail}`);
    expect(displayedEmail).toBe(expectedEmail);
  }

  /**
   * Verify the email page URL
   */
  async verifyEmailPage() {
    await expect(this.page).toHaveURL(/user\/verify-email/);
    console.log('Successfully redirected to the Verify Email page.');
  }

  /**
   * Click Log In button on verify email page
   */
  async loginInVerify() {
    await this.loginVerifyBtn.click();
  }

  /**
   * Validate login state after clicking login button
   */
  async loginValidation() {
    const isVisible = await this.loginToContinue.isVisible();
    if (isVisible) {
      console.log('Login Validation passed');
    } else {
      console.log('Login Validation failed');
    }
  }

  /**
   * Click resend email multiple times and validate rate limiting
   */
  async clickResendEmail() {
    for (let i = 1; i <= 6; i++) {
      await this.resendEmailBtn.click();
      await this.page.waitForTimeout(1000); // ⚠ MANUAL REVIEW NEEDED: Replace with proper wait

      const alertText = await this.verifyEmailAlert.textContent();
      console.log(`Attempt ${i}: ${alertText}`);

      if (i <= 5) {
        expect(alertText).toContain('We have successfully sent you a mail');
      } else {
        expect(alertText).toContain('The email verification link can only be sent five times per hour');
      }
    }
  }

  /**
   * Validate resend email validation message
   */
  async clickResendEmailValidation() {
    const isVisible = await this.resendEmailValidation.isVisible();
    if (isVisible) {
      console.log('Resend Email Validation passed');
    } else {
      console.log('Resend Email Validation failed');
    }
  }

  /**
   * Check application details section is visible
   */
  async appDetailsCheck() {
    await this.appDetailsSection.scrollIntoViewIfNeeded();
    await expect(this.appDetailsSection).toBeVisible();
    console.log('Application details is displayed on the Email verification page.');
  }
}

module.exports = { VerifyEmailPage };
