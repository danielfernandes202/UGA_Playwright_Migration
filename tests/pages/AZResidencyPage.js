// FILE: tests/pages/AZResidencyPage.js
const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class AZResidencyPage extends BasePage {
  constructor(page) {
    super(page);

    this.pageTitle = page.getByText(/Arizona residency/i);
    this.permanentHomeDD = page.locator('#select-state-permanentHome');
    this.azHomeOption = page.getByRole('option', { name: 'Arizona' });
    this.oosOption = page.getByRole('option', { name: 'Outside the U.S. or Not Listed' });

    // 12 months
    this.livingAZ12Months = page.getByLabel(/living in Arizona continuously for the last 12 months/i).first();
    this.beginLivingAZMonth = page.locator('#select-month-DOM_AZ_DT');
    this.beginLivingAZYear = page.locator('#select-year-DOM_AZ_DT');

    // Enrolled
    this.enrolledYes = page.getByLabel(/currently enrolled at another college/i).first();
    this.enrolledNo = page.getByLabel(/currently enrolled at another college/i).last();
    this.enrolledCollTextField = page.getByLabel(/college or university name/i);
    this.enrolledStateDD = page.locator('#select-ENRL_ST');

    // License
    this.licenseYes = page.getByLabel(/current driver’s license or state issued ID/i).first();
    this.licenseNo = page.getByLabel(/current driver’s license or state issued ID/i).last();
    this.licenseStateDD = page.locator('#select-state-DL_ST1');
    this.dlMonth = page.locator('#select-month-DL_ISS_DT');
    this.dlYear = page.locator('#select-year-DL_ISS_DT');

    // Vehicle
    this.ownVehicleYes = page.getByLabel(/own or operate a car/i).first();
    this.ownVehicleNo = page.getByLabel(/own or operate a car/i).last();
    this.vehicleRegisteredYes = page.getByLabel(/vehicle registered in the state of Arizona/i).first();
    this.registrationMonth = page.locator('#select-month-STVHREG');
    this.registrationYear = page.locator('#select-year-STVHREG');

    // Tax
    this.fileTaxYes = page.getByLabel(/file state taxes for/i).first();
    this.fileTaxNo = page.getByLabel(/file state taxes for/i).last();
    this.taxStateDD = page.locator('#select-state-TAX_LOC');

    // Employment
    this.employedYes = page.getByLabel('Are you currently employed?').first();
    this.employedNo = page.getByLabel('Are you currently employed?').last();
    this.primaryWorkLocDD = page.locator('#select-state-JOB_CURR');
    this.employmentMonth = page.locator('#select-month-JOB_ST_DT');
    this.employmentYear = page.locator('#select-year-JOB_ST_DT');

    // Marriage / Dependent
    this.dependentYes = page.getByLabel(/claimed as a dependent/i).first();
    this.dependentNo = page.getByLabel(/claimed as a dependent/i).last();

    // Parent details
    this.parentLiveDD = page.locator('#select-state-DOM_PAR');
    this.parentAZMonth = page.locator('#select-month-DOM_PAR_DT');
    this.parentAZYear = page.locator('#select-year-DOM_PAR_DT');
    this.parentTaxYes = page.getByLabel(/parent or legal guardian file state taxes/i).first();
    this.parentTaxStateDD = page.locator('#select-state-PAR_TAX_ST');
    this.parentDLRadios = page.getByRole('radio', { name: /parent.*driver’s license/i });
    this.parentEmployedRadios = page.getByRole('radio', { name: /parent.*employed/i });

    // Alert
    this.nonResidentAlert = page.getByText(/it appears that you are not a resident of the United States/i);

    // Save
    this.saveBtn = page.getByRole('button', { name: 'Save' });
    this.continueBtn = page.getByRole('button', { name: 'Continue' });
    this.dropdownOptions = page.getByRole('option');
  }

  async validateAZResidencyPage() {
    await expect(this.pageTitle).toBeVisible();
    console.log('Arizona residency page is displayed.');
  }

  /**
   * Select permanent home state as Out of State
   */
  async selectPermanentHomeOOS() {
    await this.permanentHomeDD.click();
    await this.oosOption.click();
  }

  /**
   * Select permanent home as Arizona
   */
  async selectPermanentHomeAZ() {
    await this.permanentHomeDD.click();
    await this.azHomeOption.click();
  }

  /**
   * Fill parent/legal guardian residency details
   */
  async fillParentLegalGuardianDetails() {
    await this.parentLiveDD.click();
    await this.azHomeOption.click();

    // Parent living in AZ date
    await this.parentAZMonth.click();
    const monthCount = await this.dropdownOptions.count();
    if (monthCount > 0) {
      await this.dropdownOptions.first().click();
    }

    await this.parentAZYear.click();
    const yearCount = await this.dropdownOptions.count();
    if (yearCount > 0) {
      await this.dropdownOptions.first().click();
    }
  }

  /**
   * Save the page
   */
  async savePage() {
    await this.saveBtn.scrollIntoViewIfNeeded();
    await this.saveBtn.click();
  }
}

module.exports = { AZResidencyPage };
