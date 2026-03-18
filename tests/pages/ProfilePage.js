// FILE: tests/pages/ProfilePage.js
const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class ProfilePage extends BasePage {
  constructor(page) {
    super(page);

    this.profileLink = page.locator("//a[text()=' Profile ']");
    this.resetPasswordLink = page.locator("//a[text()='Reset password']");
    this.logoutBtn = page.locator("//a[text()=' Log out ']");
    this.preferredFirstName = page.locator('#preferred_first_name');
  }

  /**
   * Navigate to profile page
   */
  async openProfile() {
    await this.profileLink.click();
  }

  /**
   * Click reset password link from profile
   */
  async clickResetPassword() {
    await this.resetPasswordLink.click();
  }

  /**
   * Logout
   */
  async logout() {
    await this.logoutBtn.click();
  }
}

module.exports = { ProfilePage };
