// FILE: tests/tests/TC_11_MySchools.spec.js
const { test, expect } = require('@playwright/test');
const { MySchoolsPage } = require('../pages/MySchoolsPage');
const { LogInPage } = require('../pages/LogInPage');

test.describe('TC_11 - My Schools Page Tests', () => {
  let mySchoolsPage;
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LogInPage(page);
    mySchoolsPage = new MySchoolsPage(page);

    // Use existing test account that has already completed previous pages
    const testEmail = '7360223@test.asu.edu';
    const testPassword = 'Testing10!';

    try {
      // Navigate to login page
      await loginPage.navigate();
      await loginPage.validLogIn(testEmail, testPassword);
      
      // Navigate directly to My Schools page
      console.log('Navigating directly to My Schools page...');
      await page.goto('https://apply-qa.apps.asu.edu/ug-app/5014716/my-schools');
      
      // Wait for page to load with proper selectors
      try {
        await page.waitForSelector('text=My schools', { timeout: 15000 });
        console.log('Successfully navigated to My Schools page');
      } catch (error) {
        console.log('My Schools heading not found, checking page state...');
        
        // If heading not found, wait for page to stabilize
        await page.waitForTimeout(3000);
        
        // Verify we're on My Schools page
        const currentUrl = page.url();
        if (!currentUrl.includes('my-schools')) {
          console.log('Not on My Schools page, forcing navigation...');
          await page.goto('https://apply-qa.apps.asu.edu/ug-app/5014716/my-schools');
          await page.waitForTimeout(3000);
        }
      }
      
      // Final verification - ensure we're on My Schools page
      const finalUrl = page.url();
      if (!finalUrl.includes('my-schools')) {
        console.log('Not on My Schools page, forcing navigation...');
        await page.goto('https://apply-qa.apps.asu.edu/ug-app/5014716/my-schools');
        await page.waitForTimeout(3000);
      }
      
      console.log('beforeEach setup completed. Current URL:', page.url());
    } catch (error) {
      console.log('Error in beforeEach setup:', error.message);
      throw error;
    }
  });

  test('Validate My Schools page display', async ({ page }) => {
    await mySchoolsPage.validateMySchoolsPage();
  });

  test('Select a random recent school', async ({ page }) => {
    await mySchoolsPage.selectRandomRecentSchool();
  });

  test('Select future graduation date', async ({ page }) => {
    await mySchoolsPage.selectFutureGraduationDate();
  });

  test('Have not attended college or universities', async ({ page }) => {
    await mySchoolsPage.haveNotAttendedCollege();
  });

  test('Acknowledge checkbox for NDG/VUS', async ({ page }) => {
    await mySchoolsPage.checkAcknowledgeCheckbox();
  });

  test('Save the page', async ({ page }) => {
    await mySchoolsPage.savePage();
  });
});
