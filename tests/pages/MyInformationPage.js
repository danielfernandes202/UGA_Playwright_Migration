// FILE: tests/pages/MyInformationPage.js
const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class MyInformationPage extends BasePage {
  constructor(page) {
    super(page);

    this.pageTitle = page.getByRole('heading', { name: 'My information' });

    // Former names
    this.addFormerName = page.getByRole('button', { name: 'Add a former name' });

    // Legal sex – HeadlessUI renders duplicate elements per option (checked + hidden copy),
    // causing strict mode violations when using getByRole alone.
    // We scope to the 'Legal sex' radiogroup and take .first() to pick the real visible element.
    const legalSexGroup = page.getByRole('radiogroup', { name: 'Legal sex' });
    this.maleRadio = legalSexGroup.getByRole('radio', { name: 'Male', exact: true }).first();
    this.femaleRadio = legalSexGroup.getByRole('radio', { name: 'Female', exact: true }).first();
    this.xSexRadio = legalSexGroup.getByRole('radio', { name: 'X or another legal sex' }).first();

    // Primary language
    this.primaryLangDD = page.getByRole('combobox', { name: 'Primary language spoken at home' });

    // Ethnicity / Race
    this.hispanicYesRadio = page.getByRole('radio', { name: 'Yes' }).filter({ hasText: 'Are you Hispanic/Latino?' });
    this.hispanicNoRadio = page.getByRole('radio', { name: 'No' }).filter({ hasText: 'Are you Hispanic/Latino?' });
    this.racialDD = page.getByRole('combobox', { name: 'What is your race?' });

    // Citizenship
    this.usCitizen = page.getByRole('radio', { name: 'I am a U.S. citizen' });
    this.notUSCitizen = page.getByRole('radio', { name: 'I am not a U.S. citizen' });

    // Parent or legal guardian
    this.guardianFN = page.getByRole('textbox', { name: 'First name' }).filter({ hasText: 'Parent or legal guardian' });
    this.guardianLN = page.getByRole('textbox', { name: 'Last name' }).filter({ hasText: 'Parent or legal guardian' });
    this.guardianLivingYes = page.getByRole('radio', { name: 'Yes' }).filter({ hasText: 'Is this person living?' });
    this.guardianLivingNo = page.getByRole('radio', { name: 'No' }).filter({ hasText: 'Is this person living?' });
    this.saveParentInfoBtn = page.getByRole('button', { name: 'Save' }).filter({ hasText: 'Parent or legal guardian' });
    this.cancelParentInfoBtn = page.getByRole('button', { name: 'Cancel' }).filter({ hasText: 'Parent or legal guardian' });

    // ASU affiliation checkboxes
    this.asuAffiliationCheckboxes = page.locator('input[type="checkbox"]');
    this.asuAffiliationId = page.getByRole('textbox', { name: 'What is your ASU Affiliate ID?' });

    // Military
    this.usUniformedDD = page.getByRole('combobox', { name: 'Affiliation to U.S. Uniformed Services' });

    // Education benefits (partner benefits)
    this.educationBenefitsYes = page.getByRole('radio', { name: 'Yes' }).filter({ has: page.getByText('Education benefits') });
    this.educationBenefitsNo = page.getByRole('radio', { name: 'No' }).filter({ has: page.getByText('Education benefits') });

    // Continue / Save buttons
    this.continueBtn = page.getByRole('button', { name: 'Continue' });
  }

  /**
   * Validate My Information page is displayed
   */
  async validateMyInfoPage() {
    await expect(this.pageTitle).toBeVisible();
    console.log('My information page is displayed.');
  }

  /**
   * Select legal sex
   */
  async selectLegalSex(sex = 'Male') {
    let target;
    if (sex === 'Male') {
      target = this.maleRadio;
    } else if (sex === 'Female') {
      target = this.femaleRadio;
    } else if (sex === 'X') {
      target = this.xSexRadio;
    }
    await target.scrollIntoViewIfNeeded();
    await target.click();
    console.log(`Selected legal sex: ${sex}`);
  }

  /**
   * Select primary language from dropdown
   */
  async selectPrimaryLanguage(language = 'English') {
    await this.primaryLangDD.click();
    await this.page.locator(`[role="option"]:has-text("${language}")`).first().click();
  }

  /**
   * Select US Citizenship
   */
  async selectUSCitizenship() {
    await this.usCitizen.click();
    console.log('Selected US citizenship');
  }

  /**
   * Fill country of birth
   */
  async fillCountryOfBirth(country = 'United States') {
    // Wait for country dropdown to appear after selecting citizenship
    await this.page.waitForTimeout(1000);
    const countryDropdown = this.page.getByRole('combobox', { name: 'Country, region, or territory of birth' });
    await countryDropdown.click();
    await this.page.locator(`[role="option"]:has-text("${country}")`).first().click();
    console.log(`Selected country of birth: ${country}`);
  }

  /**
   * Fill Social Security Number
   */
  async fillSocialSecurityNumber(ssn = '123456789') {
    const ssnField = this.page.getByRole('textbox', { name: 'Social Security Number' });
    await ssnField.fill(ssn);
    
    const confirmSsnField = this.page.getByRole('textbox', { name: 'Confirm your Social Security Number' });
    await confirmSsnField.fill(ssn);
    console.log('Filled Social Security Number');
  }

  /**
   * Fill home address
   */
  async fillHomeAddress(address1, city, state, zip) {
    // Select country first
    const countryDropdown = this.page.getByRole('combobox', { name: 'Home address' });
    await countryDropdown.click();
    await this.page.locator('[role="option"]:has-text("United States")').first().click();
    
    // Fill address fields
    await this.page.getByRole('textbox', { name: 'Address line 1' }).fill(address1);
    await this.page.getByRole('textbox', { name: 'City' }).fill(city);
    
    // Select state
    const stateDropdown = this.page.getByRole('combobox', { name: 'State / Province / Region' });
    await stateDropdown.click();
    await this.page.locator(`[role="option"]:has-text("${state}")`).first().click();
    
    // Fill ZIP code
    await this.page.getByRole('textbox', { name: 'ZIP / Postal code' }).fill(zip);
    
    console.log(`Filled home address: ${address1}, ${city}, ${state} ${zip}`);
  }

  /**
   * Select ASU affiliation
   */
  async selectASUAffiliation(affiliation = 'never') {
    if (affiliation === 'never') {
      await this.page.getByText('I have never been affiliated with Arizona State University').click();
    }
    console.log(`Selected ASU affiliation: ${affiliation}`);
  }

  /**
   * Select military status
   */
  async selectMilitaryStatus(status = 'none') {
    await this.usUniformedDD.click();
    if (status === 'none') {
      await this.page.locator('[role="option"]:has-text("None of these options apply to me")').first().click();
    }
    console.log(`Selected military status: ${status}`);
  }

  /**
   * Select education benefits
   */
  async selectEducationBenefits(benefits = 'no') {
    if (benefits === 'no') {
      await this.page.getByLabel('Education benefitsDo you plan').getByRole('radio', { name: 'No' }).click();
    }
    console.log(`Selected education benefits: ${benefits}`);
  }

  /**
   * Fill parent/guardian information
   */
  async fillParentGuardianInfo(firstName = 'Parent FN', lastName = 'Parent LN') {
    await this.guardianFN.fill(firstName);
    await this.guardianLN.fill(lastName);
    await this.guardianLivingYes.click();
    await this.saveParentInfoBtn.click();
  }

  /**
   * Select ASU affiliation
   */
  async fillASUAffiliation(affiliateId = '') {
    // Use checkbox role to click reliably
    const neverAffiliatedCheckbox = this.page.getByRole('checkbox', {
      name: 'I have never been affiliated with Arizona State University'
    });
    await neverAffiliatedCheckbox.scrollIntoViewIfNeeded();
    // Only click if not already checked to avoid toggling it off
    const isChecked = await neverAffiliatedCheckbox.isChecked();
    if (!isChecked) {
      await neverAffiliatedCheckbox.click();
    }

    if (affiliateId) {
      await this.asuAffiliationId.fill(affiliateId);
    }
  }

  /**
   * Select "None of these apply to me" for military status
   */
  async selectNoneMilitaryStatus() {
    await this.usUniformedDD.click();
    // Look for the "None of these apply" option
    await this.page.locator('[role="option"]:has-text("None of these")').click();
  }

  /**
   * Select "No" for education benefits (partner benefits)
   */
  async selectNoPartnerBenefits() {
    // Find the Education benefits section and click the "No" radio button
    const educationBenefitsSection = this.page.getByText('Education benefits');
    const noRadio = educationBenefitsSection.locator('..').getByRole('radio', { name: 'No' });
    await noRadio.click();
  }

  /**
   * Save the page (continue to next step)
   */
  async savePage() {
    await this.continueBtn.scrollIntoViewIfNeeded();
    await this.continueBtn.click();
  }
}

module.exports = { MyInformationPage };
