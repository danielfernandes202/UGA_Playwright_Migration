// FILE: tests/pages/MyASUProgramPage.js
const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class MyASUProgramPage extends BasePage {
  constructor(page) {
    super(page);

    // Page title and main elements
    this.pageTitle = page.getByRole('heading', { name: 'My ASU program' });
    this.academicCalendarLink = page.getByRole('link', { name: 'Academic Calendar' });
    
    // Search and filter elements
    this.iWantToDropdown = page.getByRole('combobox', { name: 'I want to..' });
    this.searchInput = page.getByRole('textbox', { name: 'Enter keywords' });
    this.interestAreaDD = page.getByRole('combobox').filter({ hasText: 'Interest area' });
    this.collegeDD = page.getByRole('combobox').filter({ hasText: 'College' });
    this.locationBtn = page.getByRole('button', { name: 'Location (1)' });
    this.clearAllFilterBtn = page.getByRole('button', { name: 'Clear all filters' });
    this.associateDegreeCheckbox = page.getByRole('checkbox', { name: 'Associate degree programs' });
    
    // Program selection
    this.chooseProgramBtn = page.getByRole('button', { name: 'Choose this program' }).first();
    this.viewDetailsLink = page.getByRole('link', { name: 'View details' });
    
    // Navigation buttons
    this.previousStepBtn = page.getByRole('button', { name: 'Previous step' });
    this.continueBtn = page.getByRole('button', { name: 'Continue' });
    
    // Degree type validation
    this.degreeTypeDisplay = page.locator('#select-degree-type span span');
  }

  /**
   * Validate My ASU Program page is displayed
   */
  async validateMyProgramPage() {
    await expect(this.pageTitle).toBeVisible();
    console.log('My ASU program page is displayed.');
  }

  /**
   * Validate the selected degree type
   */
  async validateSelectedDegreeType(expectedType) {
    // Check if "I want to.." dropdown shows the expected degree type
    const currentValue = await this.iWantToDropdown.inputValue();
    console.log(`Current degree selection: ${currentValue}`);
    if (expectedType) {
      expect(currentValue).toContain(expectedType);
    }
  }

  /**
   * Search for a program and select it
   */
  async searchAndSelectProgram(programName) {
    await this.searchInput.fill(programName);
    // Wait for search results to load
    await this.page.waitForTimeout(2000);
    // Click the first "Choose this program" button
    await this.chooseProgramBtn.click();
    // Wait for any modal or response
    await this.page.waitForTimeout(2000);
  }

  /**
   * Choose online NDG flow by clicking location button
   */
  async chooseOnlineNDGFlow() {
    // Click the location button to open location dialog
    await this.locationBtn.click();
    // Wait for dialog to appear
    await this.page.waitForTimeout(2000);
    // Look for ASU Online option and click it if available
    try {
      const asuOnlineOption = this.page.getByText('ASU Online');
      if (await asuOnlineOption.isVisible()) {
        await asuOnlineOption.click();
      }
    } catch (e) {
      console.log('ASU Online option not found in location dialog');
    }
    // Close dialog or proceed
    await this.page.waitForTimeout(1000);
  }

  /**
   * Save the page (continue to next step)
   */
  async savePage() {
    await this.continueBtn.scrollIntoViewIfNeeded();
    await this.continueBtn.click();
  }

  /**
   * Select a specific program by searching and choosing it
   */
  async selectProgram(programName) {
    await this.searchAndSelectProgram(programName);
  }

  /**
   * Clear all filters
   */
  async clearAllFilters() {
    await this.clearAllFilterBtn.click();
    await this.page.waitForTimeout(1000);
  }
}

module.exports = { MyASUProgramPage };
