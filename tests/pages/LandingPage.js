// FILE: tests/pages/LandingPage.js
const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class LandingPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);

    // Landing page locators
    this.provideFeedbackLink = page.getByRole('link', { name: 'Provide feedback' });
    this.logInBtn = page.getByRole('link', { name: 'Log in' });
    this.createAccBtn = page.getByRole('link', { name: 'create an account here' });
    this.viewAppDetailsBtn = page.getByRole('button', { name: 'View application details' });
    this.appDetailsSection = page.getByRole('heading', { name: 'Application details' });
    this.molCard = page.locator('#radio-mode-type'); // Keeping as ID if no explicit label
    this.molRadioButtons = page.getByRole('radio');
    this.molSelection = page.locator('[role="radio"][aria-checked="true"] h3');
    this.inPersonRadioButton = page.getByRole('radio', { name: /In-person/ });
    this.onlineRadioButton = page.getByRole('radio', { name: /Online/ });
    this.inPersonMOLTitle = page.getByRole('radio', { name: 'In-person I want to take most' }).locator('h3');

    // NDG / VUS
    this.pursueDegreeOption = page.getByRole('radio', { name: 'Yes, I want to pursue an associate or bachelor\'s degree.' });
    this.ndgVusOption = page.getByRole('radio', { name: 'No, I want to take individual classes as a nondegree or visiting university student.' });
    this.bachDegreeYes = page.getByRole('radio', { name: 'Yes' }).nth(1); // Second "Yes" radio for bachelor's degree
    this.bachDegreeNo = page.getByRole('radio', { name: 'No' }).nth(1); // Second "No" radio for bachelor's degree
    this.previousAsuDegreeYes = page.getByRole('radio', { name: 'Yes' }).nth(2); // Third "Yes" radio for ASU degree
    this.previousAsuDegreeNo = page.getByRole('radio', { name: 'No' }).nth(2); // Third "No" radio for ASU degree
    this.ndgVusContinue = page.getByRole('button', { name: 'Continue' });
    this.learnMoreReadmission = page.getByRole('link', { name: 'Learn more about readmission' });

    // Create account form
    this.emailInput = page.locator('#create_account_email');
    this.reEmailInput = page.locator('#create_account_confirm_email');
    this.passwordInput = page.locator('#create_account_password');
    this.rePasswordInput = page.locator('#create_account_confirmPassword');
    this.createAccLink = page.getByRole('button', { name: 'Create account' });
    this.createAccountBtn = page.getByRole('button', { name: 'Create account' });

    // Validation messages
    this.emailValidation = page.getByText('Invalid email format.');
    this.reEmailValidation = page.getByText('Email does not match.');
    this.passwordValidation10 = page.getByText('The password must be at least 10 characters long.');
    this.passwordValidation1 = page.getByText('The password must contain at least 1 number.');
    this.passwordValidation1U = page.getByText('The password must contain at least 1 uppercase letter.');
    this.passwordValidation1L = page.getByText('The password must contain at least 1 lowercase letter.');
    this.errorFeedback = page.locator('.invalid-feedback');

    // Degree type
    this.assOrBachDegreeElement = page.getByRole('radio', { name: 'Yes, I want to pursue an associate or bachelor\'s degree' });
  }

  async navigate() {
    await super.navigate('/');
    await this.handleCookieBanner();
  }

  /**
   * View Application Details section
   */
  async viewAppDetails() {
    if (await this.viewAppDetailsBtn.isVisible()) {
      console.log('View application details button is present on the landing page.');
      await this.viewAppDetailsBtn.click();
      await expect(this.appDetailsSection).toBeVisible();
      console.log('Application details is displayed on the landing page.');
    }
  }

  /**
   * Validate the Log In button redirects correctly
   */
  async validateLogIn() {
    const loginButton = this.logInBtn;
    if (await loginButton.isVisible()) {
      console.log('Log In button is present on the Entry/Home page.');
      await loginButton.click();
      await this.page.waitForURL('**/user/login');
      console.log('Successfully redirected to the login page.');
      await this.navigateBack();
    }
  }

  /**
   * Validate the Create Account here link
   */
  async validateCreateAcc() {
    const [popup] = await Promise.all([
      this.page.waitForEvent('popup'),
      this.createAccBtn.click(),
    ]);
    await popup.waitForLoadState();
    const url = popup.url();
    if (url.includes('webapp4.asu.edu/uga_admissionsapp/')) {
      console.log('Create An Account here link works as expected!');
    }
    await popup.close();
  }

  /**
   * Choose random Mode of Learning (MOL)
   */
  async randomMOL() {
    await this.waitForLoaderToDisappear();
    await this.waitForProgressbarToDisappear();

    const radioButtons = this.molRadioButtons;
    const count = await radioButtons.count();
    console.log(`No. of MOL cards = ${count}`);

    const randomIndex = Math.floor(Math.random() * count);
    await radioButtons.nth(randomIndex).click();

    const selectedMOL = await this.molSelection.textContent();
    console.log(`How would you like to attend? ${selectedMOL}`);
    return selectedMOL;
  }

  /**
   * Choose In-person MOL
   */
  async inPersonMOL() {
    await this.inPersonRadioButton.scrollIntoViewIfNeeded();
    await this.inPersonRadioButton.click();
    const selectedMOL = await this.inPersonMOLTitle.textContent();
    console.log(`How would you like to attend? ${selectedMOL}`);
    return selectedMOL;
  }

  /**
   * Choose Online MOL
   */
  async onlineMOL() {
    await this.waitForLoaderToDisappear();
    await this.waitForProgressbarToDisappear();
    await this.onlineRadioButton.scrollIntoViewIfNeeded();
    await this.onlineRadioButton.click();
    const selectedMOL = await this.molSelection.textContent();
    console.log(`How would you like to attend? ${selectedMOL}`);
    return selectedMOL;
  }

  /**
   * Create account with credentials
   */
  async createAccount(email, reEmail, password, rePassword) {
    await this.emailInput.fill(email);
    await this.reEmailInput.fill(reEmail);
    await this.passwordInput.fill(password);
    await this.rePasswordInput.fill(rePassword);
  }

  /**
   * Create a random account for testing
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

    await this.createAccLink.click();

    return { email, password };
  }

  /**
   * Select "Yes, I want to pursue an associate or bachelor's degree"
   */
  async assOrBachDegreeType() {
    await this.assOrBachDegreeElement.scrollIntoViewIfNeeded();
    await this.assOrBachDegreeElement.click({ force: true });
    console.log("Are you pursuing a degree or only interested in taking classes? : Yes, I want to pursue an associate or bachelor's degree.");
  }

  /**
   * Select "No, I want to take individual classes" → navigate pursue degree flow
   */
  async pursueDegreeType() {
    await this.ndgVusOption.scrollIntoViewIfNeeded();
    await this.ndgVusOption.click();

    // Have you already earned a bachelor's degree? - Yes
    await this.bachDegreeYes.scrollIntoViewIfNeeded();
    await this.bachDegreeYes.click();

    // Click grad app link and verify URL
    await this.gradAppLink.scrollIntoViewIfNeeded();
    await this.gradAppLink.click();
    await expect(this.page).toHaveURL('https://webapp4.asu.edu/dgsadmissions/Index.jsp');

    await this.page.goBack();

    // Bachelor's degree - No
    await this.bachDegreeNo.click();

    // Previously started at ASU - Yes
    await this.previousAsuDegreeYes.click();

    // Learn more about readmission
    const [readmissionPopup] = await Promise.all([
      this.page.waitForEvent('popup'),
      this.learnMoreReadmission.click(),
    ]);
    await readmissionPopup.waitForLoadState();
    expect(readmissionPopup.url()).toContain('admission.asu.edu/apply/first-year/readmission');
    await readmissionPopup.close();

    await this.applyToPursueDegree.click();
  }

  /**
   * Select NDG/VUS degree type flow
   */
  async ndgVusDegreeType() {
    await this.ndgVusOption.click();
    await this.bachDegreeNo.click();
    await this.previousAsuDegreeNo.click();

    await this.ndgVusContinue.scrollIntoViewIfNeeded();
    await this.ndgVusContinue.click();
  }
}

module.exports = { LandingPage };
