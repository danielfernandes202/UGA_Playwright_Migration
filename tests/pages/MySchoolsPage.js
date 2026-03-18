// FILE: tests/pages/MySchoolsPage.js
const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class MySchoolsPage extends BasePage {
  constructor(page) {
    super(page);

    this.pageTitle = page.getByText('My schools');
    this.schoolCountryDD = page.locator('#high_school_country_select'); // Complex combobox
    this.schoolStateDD = page.locator('#school_state'); 
    this.schoolCityDD = page.locator('#school_city');
    this.highSchoolDD = page.locator('#school_highschool');
    this.schoolCityTextField = page.getByLabel('City');
    this.schoolStateTextField = page.getByLabel('State / Territory');
    this.schoolNameTextField = page.getByLabel('Name of school');
    this.gradMonth = page.locator('#school_graduation_date_month');
    this.gradYear = page.locator('#school_graduation_date_year');
    this.transcriptNameDD = page.locator('#school_transcript_name');
    this.saveSchoolBtn = page.getByRole('button', { name: 'Save school' });
    this.addHighSchoolBtn = page.getByRole('button', { name: 'Add a high school' });

    // Past high school dates
    this.dateFirstMonth = page.locator('#school_first_date_month');
    this.dateFirstYear = page.locator('#school_first_date_year');
    this.dateLastMonth = page.locator('#school_last_date_month');
    this.dateLastYear = page.locator('#school_last_date_year');

    // College and universities
    this.collegeRadios = page.getByRole('radio');
    this.semesterCredits = page.getByLabel('How many semester credits');
    this.institutionCountryDD = page.locator('#institute_country_select');
    this.institutionStateDD = page.locator('#institute_state');
    this.institutionCityDD = page.locator('#institute_city');
    this.selectInstitutionDD = page.locator('#institute_institution');
    this.degreeAwardedDD = page.locator('#institute_degree_awarded');
    this.degreeConcentration = page.getByLabel('major or concentration');
    this.saveInstitutionBtn = page.getByRole('button', { name: 'Save institution' });
    this.addSchoolBtn = page.getByRole('button', { name: 'Add a school' });

    // Previous college eligibility
    this.firstIneligibleIN = page.getByLabel('institution name');
    this.explanation1stIN = page.getByLabel('briefly explain');

    // Transcript policy
    this.acknowledgeCheckBox = page.getByRole('checkbox');
    this.transcriptRequirementsLink = page.getByRole('link', { name: /transcripts do I need/ });

    // Common
    this.usCountry = page.getByRole('option', { name: 'United States' });
    this.azState = page.getByRole('option', { name: 'Arizona' });
    this.continueBtn = page.getByRole('button', { name: 'Continue' });
    this.saveBtn = page.getByRole('button', { name: 'Save' });
    this.dropdownOptions = page.getByRole('option');
  }

  async validateMySchoolsPage() {
    await expect(this.pageTitle).toBeVisible();
    console.log('My schools page is displayed.');
  }

  /**
   * Select a random recent school (US-based)
   */
  async selectRandomRecentSchool() {
    // Select country - United States
    await this.schoolCountryDD.click();
    await this.usCountry.click();

    // Select state - Arizona
    await this.schoolStateDD.click();
    await this.azState.click();

    // Select random city
    await this.schoolCityDD.click();
    const cityCount = await this.dropdownOptions.count();
    if (cityCount > 0) {
      const randomCity = Math.floor(Math.random() * cityCount);
      await this.dropdownOptions.nth(randomCity).click();
    }

    // Select random high school
    await this.highSchoolDD.click();
    const schoolCount = await this.dropdownOptions.count();
    if (schoolCount > 0) {
      const randomSchool = Math.floor(Math.random() * schoolCount);
      await this.dropdownOptions.nth(randomSchool).click();
    }
  }

  /**
   * Select a future graduation date
   */
  async selectFutureGraduationDate() {
    const currentYear = new Date().getFullYear();
    const futureYear = currentYear + 1;

    await this.gradMonth.click();
    const monthCount = await this.dropdownOptions.count();
    if (monthCount > 0) {
      await this.dropdownOptions.nth(Math.floor(Math.random() * monthCount)).click();
    }

    await this.gradYear.click();
    await this.page.locator(`//ul//li[contains(text(),'${futureYear}')]`).click();
  }

  /**
   * Select "No" for have attended college
   */
  async haveNotAttendedCollege() {
    const noRadio = this.collegeRadios.last();
    await noRadio.click({ force: true });
  }

  /**
   * Check the acknowledge checkbox for NDG/VUS
   */
  async checkAcknowledgeCheckbox() {
    await this.acknowledgeCheckBox.click({ force: true });
  }

  /**
   * Save the page
   */
  async savePage() {
    await this.saveBtn.scrollIntoViewIfNeeded();
    await this.saveBtn.click();
  }
}

module.exports = { MySchoolsPage };
