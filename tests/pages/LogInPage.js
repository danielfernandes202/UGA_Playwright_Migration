// FILE: tests/pages/LogInPage.js
const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');
const { BUTTONS, LINKS, HEADINGS, VALIDATION_MESSAGES, FORM_FIELDS } = require('../constants/LocatorConstants');

class LogInPage extends BasePage {
  constructor(page) {
    super(page);

    this.emailInput = page.getByPlaceholder('Enter your email');
    this.passwordInput = page.getByPlaceholder('Enter password');
    this.logInButton = page.getByRole('button', { name: 'Log in', exact: true });
    this.loginWithAsuriteBtn = page.getByRole('button', { name: 'Log in with ASURITE' });
    this.invalidEmailFormat = page.getByText('Invalid email.');
    this.emailNotFound = page.getByText('Incorrect email or password.');
    this.incorrectEmailOrPassword = page.getByText('Incorrect email or password.');
    this.loggingIn = page.getByText('Logging in').locator('..');
    this.createAccLink = page.getByRole('link', { name: 'Create an account' });
  }

  async navigate() {
    await super.navigate('/user/login');
  }

  /**
   * Click Login with ASURITE button and validate
   */
  async loginWithAsurite() {
    await this.loginWithAsuriteBtn.click();
  }

  /**
   * Validate ASURITE login redirection
   */
  async validateLoginWithAsurite() {
    await this.page.waitForURL('**/weblogin.asu.edu/**');
    console.log('Log In With Asurite button works as expected!');
    await this.navigateBack();
    await this.emailInput.clear();
  }

  /**
   * Log in with email and password
   */
  async logIn(email, password) {
    await this.emailInput.clear();
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
  }

  /**
   * Validate email format during login
   */
  async validateEmail(email, password) {
    const emailRegex = /.*@.*\..*/;
    const isEmailValid = emailRegex.test(email);

    if (isEmailValid) {
      const passwordRegex = /^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z]).{10,}$/;
      const isPasswordValid = passwordRegex.test(password);

      if (!isPasswordValid) {
        await this.logInButton.click();
        await expect(this.emailNotFound).toBeVisible();
        await this.refreshPage();
      } else {
        await this.logInButton.click();
        await expect(this.incorrectEmailOrPassword).toBeVisible();
        await this.refreshPage();
      }
    } else {
      if (!(email.includes('@') && email.includes('.'))) {
        await expect(this.invalidEmailFormat).toBeVisible();
        await this.refreshPage();
      }
    }
  }

  /**
   * Perform valid login
   */
  async validLogIn(email = '', password = 'Testing10!') {
    if (email) {
      await this.emailInput.fill(email);
    }
    await this.passwordInput.fill(password);
    await this.logInButton.scrollIntoViewIfNeeded();
    await this.logInButton.click();
    // Wait for navigation to complete
    await this.page.waitForTimeout(3000);
  }

  /**
   * Click create account link
   */
  async createAccLinkClick() {
    await this.createAccLink.click();
  }
}

module.exports = { LogInPage };
