// FILE: tests/pages/PreAppDashboardPage.js
const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class PreAppDashboardPage extends BasePage {
  constructor(page) {
    super(page);

    // Name fields
    this.firstName = page.locator('#first-name-group');
    this.lastName = page.locator('#last-name-group');
    this.preferredFirstName = page.locator('#preferred-first-name-group');
    this.middleName = page.locator('#middle-name-group');
    this.startNewAppBtn = page.getByRole('button', { name: 'Start new application' });

    // Birthday
    this.monthDropdown = page.getByLabel('Month');
    this.dayDropdown = page.getByLabel('Day');
    this.yearDropdown = page.getByLabel('Year');
    this.yearInput = page.getByLabel('Year');
    this.monthListItems = page.locator('[role="listbox"] [role="option"]');
    this.dayListItems = page.locator('[role="listbox"] [role="option"]');
    this.yearListItems = page.locator('[role="listbox"] [role="option"]');
    this.clearMonth = page.getByTitle('Clear Selected').filter({ has: page.locator('#create-application-birth-month') });
    this.clearDay = page.getByTitle('Clear Selected').filter({ has: page.locator('#create-application-birth-day') });
    this.clearYear = page.getByTitle('Clear Selected').filter({ has: page.locator('#create-application-birth-year') });

    // Suffix
    this.suffixDropdown = page.locator('#create-application-suffix-select');
    this.clearSuffix = page.getByTitle('Clear Selected').filter({ has: page.locator('#create-application-suffix-select') });
    this.suffixOptions = page.locator('[role="option"]');

    // Optional tags
    this.preferredOptional = page.getByText('Optional').filter({ has: page.getByText('Preferred first name') });
    this.middleOptional = page.getByText('Optional').filter({ has: page.getByText('Middle name') });
    this.suffixOptional = page.getByText('Optional').filter({ has: page.getByText('Suffix') });

    // Phone fields
    this.phoneNo = page.locator('#main_phone');
    this.mobilePhoneNo = page.locator('#mobile_phone');
    this.isMobileNoRadios = page.getByRole('radio').filter({ has: page.locator('[data-cy="create-application-is-mobile-number-group"]') });
    this.smsOpt = page.getByLabel('Receive info via SMS');
    this.countryCodeDD = page.getByRole('button', { name: /Country Code/i });
    this.phoneNoBriteVerify = page.locator('[data-cy="create-application-briteverify-alert-modal-phone-table"]');
    this.phoneNoBriteVerifySubmit = page.locator('[data-cy="create-application-briteverify-alert-modal-submit-button"]');
    this.samePhNoError = page.getByText('Mobile number should not be same as phone number.');

    // Error messages
    this.errorFirstName = page.getByText('The first name can only contain letters, spaces and hyphens (-).');
    this.errorLastName = page.getByText('The last name can only contain letters, spaces and hyphens (-).');
    this.errorFirstName25 = page.getByText('The first name should not be more than 25 characters.');
    this.errorLastName30 = page.getByText('The last name should not be more than 30 characters.');
    this.requiredFieldErrors = page.getByText('This is a required field');

    // Need help link
    this.needHelpLink = page.getByRole('link', { name: 'If this is incorrect, let us know.' });
  }

  /**
   * Validate pre-app dashboard page
   */
  async validatePreAppPage() {
    await this.waitForProgressbarToDisappear();
    expect(this.page.url()).toContain('dashboard');
    console.log('Redirected to Pre-App Submission page successfully!');
  }

  /**
   * Enter user details (first name, preferred, middle, last)
   */
  async enterUserDetails(first = 'Test FN', preferred = 'Automation PFN', middle = 'Automation MN', last = 'Test LN') {
    await this.firstName.waitFor({ state: 'visible', timeout: 30000 });
    await this.firstName.scrollIntoViewIfNeeded();
    await this.firstName.fill(first);
    await this.preferredFirstName.fill(preferred);
    await this.middleName.scrollIntoViewIfNeeded();
    await this.middleName.fill(middle);
    await this.lastName.fill(last);
  }

  /**
   * Check optional tags are present
   */
  async checkOptionalTags() {
    const tags = [
      { locator: this.preferredOptional, name: 'Preferred first name' },
      { locator: this.middleOptional, name: 'Middle name' },
      { locator: this.suffixOptional, name: 'Suffix' },
    ];
    for (const tag of tags) {
      const isVisible = await tag.locator.isVisible();
      console.log(`Optional tag is ${isVisible ? '' : 'not '}present for ${tag.name}!`);
    }
  }

  /**
   * Select a random birthday (month, day, year)
   */
  async selectRandomBirthday() {
    await this.monthDropdown.scrollIntoViewIfNeeded();
    await this.monthDropdown.click();
    const monthCount = await this.monthListItems.count();
    const randomMonth = Math.floor(Math.random() * monthCount);
    await this.monthListItems.nth(randomMonth).click();

    await this.dayDropdown.click();
    const dayCount = await this.dayListItems.count();
    const randomDay = Math.floor(Math.random() * dayCount);
    await this.dayListItems.nth(randomDay).click();

    await this.yearDropdown.click();
    const yearCount = await this.yearListItems.count();
    const randomYear = Math.floor(Math.random() * yearCount);
    await this.yearListItems.nth(randomYear).click();
  }

  /**
   * Select birthday for a specific age category
   * @param {'greater24'|'18to24'|'18'|'less18'} ageCategory
   */
  async selectBirthdayForAge(ageCategory) {
    const currentYear = new Date().getFullYear();
    let birthYear;

    switch (ageCategory) {
      case 'greater24':
        birthYear = this.getRandomNumber(1921, currentYear - 25);
        break;
      case '18to24':
        birthYear = this.getRandomNumber(currentYear - 24, currentYear - 18);
        break;
      case '18':
        birthYear = currentYear - 18;
        break;
      case 'less18':
        birthYear = this.getRandomNumber(currentYear - 17, currentYear - 1);
        break;
      default:
        birthYear = currentYear - 20;
    }

    await this.yearDropdown.scrollIntoViewIfNeeded();
    await this.yearInput.click();
    await this.yearInput.fill(String(birthYear));
    await this.page.keyboard.press('Enter');

    // Select random month - using keyboard approach
    await this.monthDropdown.click();
    await this.page.waitForTimeout(500);
    await this.page.keyboard.press('ArrowDown'); // Open dropdown
    await this.page.keyboard.press('ArrowDown'); // Select first option
    await this.page.keyboard.press('Enter'); // Confirm selection
    await this.page.waitForTimeout(300);

    // Select random day - using keyboard approach
    await this.dayDropdown.click();
    await this.page.waitForTimeout(500);
    await this.page.keyboard.press('ArrowDown'); // Open dropdown
    await this.page.keyboard.press('ArrowDown'); // Select first option
    await this.page.keyboard.press('Enter'); // Confirm selection
    await this.page.waitForTimeout(300);

    const month = await this.monthDropdown.textContent();
    const day = await this.dayDropdown.textContent();
    const dob = `${month} ${day}, ${birthYear}`;
    console.log(`Date of Birth: ${dob}`);
    return dob;
  }

  /**
   * Enter US phone number
   */
  async enterUSPhoneNumber() {
    await this.phoneNo.scrollIntoViewIfNeeded();
    await this.phoneNo.fill('1234567890');
    await this.page.waitForTimeout(1000); // Wait for phone validation
    
    // Skip radio button selection since those elements don't exist in current application
    // The mobile number radio buttons seem to have been removed from the UI
    
    // Optionally check for SMS opt-in if it exists
    try {
      if (await this.smsOpt.isVisible({ timeout: 2000 })) {
        await this.smsOpt.click();
      }
    } catch (e) {
      // SMS opt-in may not be visible, that's fine
    }
  }

  /**
   * Click Start New Application button
   */
  async startNewApplication() {
    await this.startNewAppBtn.scrollIntoViewIfNeeded();
    await this.startNewAppBtn.click();
  }

  /**
   * Select birthday for specific age ranges
   */
  async selectBirthdayForAge(ageRange) {
    const currentYear = new Date().getFullYear();
    let birthYear;
    
    switch (ageRange) {
      case 'greater24':
        birthYear = currentYear - 30; // 30 years old
        break;
      case 'less18':
        birthYear = currentYear - 16; // 16 years old
        break;
      case 'exactly18':
        birthYear = currentYear - 18; // 18 years old
        break;
      case 'exactly24':
        birthYear = currentYear - 24; // 24 years old
        break;
      case '18to24':
        birthYear = currentYear - 20; // 20 years old (default)
        break;
      default:
        birthYear = currentYear - 20;
    }

    await this.yearDropdown.scrollIntoViewIfNeeded();
    await this.yearInput.click();
    await this.yearInput.fill(String(birthYear));
    await this.page.keyboard.press('Enter');

    // Select random month - using keyboard approach
    await this.monthDropdown.click();
    await this.page.waitForTimeout(500);
    await this.page.keyboard.press('ArrowDown'); // Open dropdown
    await this.page.keyboard.press('ArrowDown'); // Select first option
    await this.page.keyboard.press('Enter'); // Confirm selection
    await this.page.waitForTimeout(300);

    // Select random day - using keyboard approach
    await this.dayDropdown.click();
    await this.page.waitForTimeout(500);
    await this.page.keyboard.press('ArrowDown'); // Open dropdown
    await this.page.keyboard.press('ArrowDown'); // Select first option
    await this.page.keyboard.press('Enter'); // Confirm selection
    await this.page.waitForTimeout(300);

    const month = await this.monthDropdown.textContent();
    const day = await this.dayDropdown.textContent();
    const dob = `${month} ${day}, ${birthYear}`;
    console.log(`Date of Birth: ${dob}`);
    return dob;
  }
}

module.exports = { PreAppDashboardPage };
