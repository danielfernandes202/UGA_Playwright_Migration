// FILE: tests/tests/TC_10_MyASUProgram.spec.js
const { test, expect } = require('@playwright/test');
const { MyASUProgramPage } = require('../pages/MyASUProgramPage');
const { LogInPage } = require('../pages/LogInPage');
const { MyInformationPage } = require('../pages/MyInformationPage');

let loginPage;
let myInfoPage;
let myProgramPage;

test.describe('TC_10 - My ASU Program Page Tests', () => {
  test.beforeEach(async ({ page }) => {
    loginPage = new LogInPage(page);
    myInfoPage = new MyInformationPage(page);
    myProgramPage = new MyASUProgramPage(page);

    // Use existing test account that has already completed My Information page
    const testEmail = '7360223@test.asu.edu';
    const testPassword = 'Testing10!';

    try {
      // Navigate to login page
      await loginPage.navigate();
      await loginPage.validLogIn(testEmail, testPassword);
      
      // Skip My Information page completion since test account has already completed it
      // Navigate directly to My ASU Program page
      console.log('Navigating directly to My ASU Program page...');
      await page.goto('https://apply-qa.apps.asu.edu/ug-app/5014716/my-program');
      
      // Wait for page to load with proper selectors
      try {
        await page.waitForSelector('h1:has-text("My ASU program")', { timeout: 15000 });
        console.log('Successfully navigated to My ASU Program page');
      } catch (error) {
        console.log('My ASU program heading not found, checking page state...');
        
        // If heading not found, check if we need to complete My Information first
        const currentUrl = page.url();
        if (currentUrl.includes('my-information')) {
          console.log('Redirected to My Information page, attempting to complete it...');
          await page.waitForTimeout(3000);
          
          // Complete My Information page with all required fields
          try {
            await myInfoPage.selectLegalSex('Male');
            await myInfoPage.selectPrimaryLanguage('English');
            await myInfoPage.selectUSCitizenship();
            await myInfoPage.fillCountryOfBirth('United States');
            await myInfoPage.fillSocialSecurityNumber('123456789');
            await myInfoPage.fillHomeAddress('123 Test Street', 'Phoenix', 'Arizona', '85001');
            await myInfoPage.selectASUAffiliation('never');
            await myInfoPage.selectMilitaryStatus('none');
            await myInfoPage.selectEducationBenefits('no');
            await myInfoPage.savePage();
            
            // Wait for navigation to My ASU Program page
            await page.waitForTimeout(5000);
            
            // Verify we're on My ASU Program page
            const postSubmitUrl = page.url();
            if (!postSubmitUrl.includes('my-program')) {
              console.log('Form submission did not navigate to My ASU Program page');
              // Force navigation
              await page.goto('https://apply-qa.apps.asu.edu/ug-app/5014716/my-program');
              await page.waitForTimeout(3000);
            }
          } catch (formError) {
            console.log('Error completing My Information page:', formError.message);
            // Force navigation to My ASU Program page as fallback
            await page.goto('https://apply-qa.apps.asu.edu/ug-app/5014716/my-program');
            await page.waitForTimeout(3000);
          }
        }
      }
      
      // Final verification - ensure we're on My ASU Program page
      const finalUrl = page.url();
      if (!finalUrl.includes('my-program')) {
        console.log('Not on My ASU Program page, forcing navigation...');
        await page.goto('https://apply-qa.apps.asu.edu/ug-app/5014716/my-program');
        await page.waitForTimeout(3000);
      }
      
      console.log('beforeEach setup completed. Current URL:', page.url());
    } catch (error) {
      console.log('Error in beforeEach setup:', error.message);
      throw error;
    }
  });

  test('Validate My ASU Program page display', async ({ page }) => {
    await myProgramPage.validateMyProgramPage();
  });

  test('Validate selected degree type', async ({ page }) => {
    await myProgramPage.validateSelectedDegreeType('pursue a degree');
  });

  test('Choose Online NDG flow', async ({ page }) => {
    await myProgramPage.chooseOnlineNDGFlow();
  });

  test('Save the page', async ({ page }) => {
    await myProgramPage.savePage();
  });

  test('Search for a program', async ({ page }) => {
    await myProgramPage.searchAndSelectProgram('Business');
  });

  test('Select a specific program', async ({ page }) => {
    await myProgramPage.selectProgram('Business');
  });

  test('Clear all filters', async ({ page }) => {
    await myProgramPage.clearAllFilters();
  });
});
