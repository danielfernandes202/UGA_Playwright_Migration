// FILE: tests/pages/CreateAccountPage.js
const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class CreateAccountPage extends BasePage {
  constructor(page) {
    super(page);

    // Form fields
    this.emailInput = page.getByPlaceholder('Enter your email address');
    this.reEmailInput = page.getByPlaceholder('Retype your email address');
    this.passwordInput = page.getByPlaceholder('Enter a password');
    this.rePasswordInput = page.getByPlaceholder('Retype your password');
    this.createAccountBtn = page.getByRole('button', { name: 'Create account' });
    this.createAccBtn = page.getByRole('link', { name: 'Create an account here' });

    // Validation messages
    this.emailValidation = page.getByText('Invalid email format.');
    this.reEmailValidation = page.getByText('Email does not match.');
    this.reEmailValidation1 = page.getByText('Invalid email format.');
    this.passwordValidation10 = page.getByText('The password must be at least 10 characters long.');

    // Links
    this.loginHereLink = page.getByRole('link', { name: 'Log in' });
    this.loginToContinue = page.getByRole('heading', { name: 'Log in to continue' });
    this.phoneLink = page.getByRole('link', { name: /480-965-7788|866-277-6589/ });
    this.emailLink = page.getByRole('link', { name: /admissions@asu.edu|enrollmentonline@asu.edu/ });

    // Application guide
    this.appGuideLink = page.locator("//div[@data-cy='portal-block-app-quick-facts-application-guide']//a");
    this.errorFeedback = page.locator("//div[@class='invalid-feedback']");
  }

  async navigate() {
    await super.navigate('/user/create');
  }

  /**
   * Open and validate create account page URL
   */
  async openAndValidateCreateAcc() {
    await this.createAccBtn.click();
    await expect(this.page).toHaveURL(/user\/create/);
    console.log('Successfully redirected to the Create Account page.');
  }

  /**
   * Click 'log in here' link and validate
   */
  async clickLogInHereLink() {
    await this.loginHereLink.click();
  }

  /**
   * Validate that login page is displayed after clicking 'log in here'
   */
  async validateClickLoginHereLink() {
    await expect(this.loginToContinue).toBeVisible();
    console.log('Log in here link works as expected!');
    await this.navigateBack();
  }

  /**
   * Validate Create an Account here link opens correct URL
   */
  async clickValidateCreateAnAccountLink() {
    const [popup] = await Promise.all([
      this.page.waitForEvent('popup'),
      this.createAccBtn.click(),
    ]);
    await popup.waitForLoadState();
    if (popup.url().includes('webapp4.asu.edu/uga_admissionsapp/')) {
      console.log('Create An Account here link works as expected!');
    }
    await popup.close();
  }

  /**
   * Validate enrollment support phone number
   */
  async checkAndValidateEnrollmentSupportPhone() {
    const phone = this.phoneLink;
    const text = await phone.textContent();
    expect(text).toBe('866-277-6589');
  }

  /**
   * Validate email link
   */
  async checkAndValidateEmail() {
    const email = this.emailLink;
    const text = await email.textContent();
    expect(text).toBe('enrollmentonline@asu.edu');
  }

  /**
   * Fill the create account form
   */
  async createAccount(email, reEmail, password, rePassword) {
    await this.emailInput.fill(email);
    await this.reEmailInput.fill(reEmail);
    await this.passwordInput.fill(password);
    await this.rePasswordInput.fill(rePassword);
  }

  /**
   * Create a random account
   */
  async createRandomAccount() {
    const email = this.generateRandomEmail();
    const password = 'Testing10!';

    await this.emailInput.fill(email);
    await this.reEmailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.rePasswordInput.fill(password);

    console.log(`VALID EMAIL: ${email}`);
    console.log(`VALID PASSWORD: ${password}`);

    await this.createAccountBtn.click();

    return { email, password };
  }

  /**
   * Validate the Application guide link
   */
  async validateApplicationGuide() {
    await this.appGuideLink.scrollIntoViewIfNeeded();
    const [popup] = await Promise.all([
      this.page.waitForEvent('popup'),
      this.appGuideLink.click(),
    ]);
    await popup.waitForLoadState();
    console.log(`Application guide URL: ${popup.url()}`);
    await popup.close();
  }
}

module.exports = { CreateAccountPage };
