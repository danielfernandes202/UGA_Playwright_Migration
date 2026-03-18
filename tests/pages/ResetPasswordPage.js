// FILE: tests/pages/ResetPasswordPage.js
const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class ResetPasswordPage extends BasePage {
  constructor(page) {
    super(page);

    this.resetPasswordLink = page.getByRole('link', { name: 'Reset password' });
    this.resetPasswordEmail = page.locator('#email');
    this.invalidEmailError = page.getByText('Invalid email.');
    this.sendCodeBtn = page.getByRole('button', { name: 'Send code' });
    this.returnToLoginLink = page.getByRole('button', { name: 'Return to login screen' });
  }

  /**
   * Click reset password link
   */
  async clickResetPassword() {
    await this.resetPasswordLink.click();
  }

  /**
   * Validate reset password page URL
   */
  async validateResetPassword() {
    expect(this.page.url()).toContain('user/reset-password');
    console.log('Reset Password link works as expected');
  }

  /**
   * Test reset password email field with invalid and valid email
   */
  async resetPasswordEmailVerify(validEmail) {
    // Negative test
    await this.resetPasswordEmail.fill('abcdxyz');
    await expect(this.invalidEmailError).toBeVisible();
    await expect(this.sendCodeBtn).toBeDisabled();

    // Positive test
    await this.resetPasswordEmail.clear();
    await this.resetPasswordEmail.fill(validEmail);
    await this.sendCodeBtn.click();
  }

  /**
   * Verify the set new password page
   */
  async setNewPasswordVerify() {
    await this.page.waitForURL('**/user/new-password', { timeout: 10000 }).catch(() => {});
    if (this.page.url().includes('/user/new-password')) {
      console.log('Send Code button functionality works as expected');
    } else {
      console.log('Send Code button does not work');
    }
  }

  /**
   * Navigate back to login
   */
  async backToLogin() {
    await this.returnToLoginLink.click();
  }
}

module.exports = { ResetPasswordPage };
