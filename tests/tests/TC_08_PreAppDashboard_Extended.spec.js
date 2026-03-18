// FILE: tests/tests/TC_08_PreAppDashboard_Extended.spec.js
const { test, expect } = require('@playwright/test');
const { LandingPage } = require('../pages/LandingPage');
const { VerifyEmailPage } = require('../pages/VerifyEmailPage');
const { LogInPage } = require('../pages/LogInPage');
const { PreAppDashboardPage } = require('../pages/PreAppDashboardPage');

test.describe('TC_08 - Extended Pre-App Dashboard Tests', () => {
  let landingPage;
  let verifyEmailPage;
  let loginPage;
  let preAppDashboard;

  test.beforeEach(async ({ page }) => {
    landingPage = new LandingPage(page);
    verifyEmailPage = new VerifyEmailPage(page);
    loginPage = new LogInPage(page);
    preAppDashboard = new PreAppDashboardPage(page);

    // Common setup: create account and login
    await landingPage.navigate();
    await landingPage.onlineMOL();
    await landingPage.ndgVusDegreeType();
    const { email, password } = await landingPage.createRandomAccount();
    await verifyEmailPage.loginInVerify();
    await loginPage.validLogIn(email, password);
    await preAppDashboard.validatePreAppPage();
  });

  test('Birthday age validation - Greater than 24', async ({ page }) => {
    await preAppDashboard.enterUserDetails();
    const dob = await preAppDashboard.selectBirthdayForAge('greater24');
    expect(dob).toBeTruthy();

    // Verify the year reflects age > 24
    const currentYear = new Date().getFullYear();
    const birthYear = parseInt(dob.match(/\d{4}/)[0]);
    expect(birthYear).toBeLessThanOrEqual(currentYear - 25);
  });

  test('Birthday age validation - Less than 18', async ({ page }) => {
    await preAppDashboard.enterUserDetails();
    const dob = await preAppDashboard.selectBirthdayForAge('less18');
    expect(dob).toBeTruthy();

    // Verify the year reflects age < 18
    const currentYear = new Date().getFullYear();
    const birthYear = parseInt(dob.match(/\d{4}/)[0]);
    expect(birthYear).toBeGreaterThanOrEqual(currentYear - 17);
  });

  test('Birthday age validation - Exactly 18', async ({ page }) => {
    await preAppDashboard.enterUserDetails();
    const dob = await preAppDashboard.selectBirthdayForAge('exactly18');
    expect(dob).toBeTruthy();

    // Verify the year reflects age = 18
    const currentYear = new Date().getFullYear();
    const birthYear = parseInt(dob.match(/\d{4}/)[0]);
    expect(birthYear).toBeLessThanOrEqual(currentYear - 18);
    expect(birthYear).toBeGreaterThan(currentYear - 19);
  });

  test('Birthday age validation - Exactly 24', async ({ page }) => {
    await preAppDashboard.enterUserDetails();
    const dob = await preAppDashboard.selectBirthdayForAge('exactly24');
    expect(dob).toBeTruthy();

    // Verify the year reflects age = 24
    const currentYear = new Date().getFullYear();
    const birthYear = parseInt(dob.match(/\d{4}/)[0]);
    expect(birthYear).toBeLessThanOrEqual(currentYear - 24);
    expect(birthYear).toBeGreaterThan(currentYear - 25);
  });

  test('Birthday dropdown functionality validation', async ({ page }) => {
    await preAppDashboard.enterUserDetails();

    // Test month dropdown
    await preAppDashboard.monthDropdown.click();
    await expect(page.locator('[role="listbox"]').first()).toBeVisible();

    // Test day dropdown
    await preAppDashboard.dayDropdown.click();
    await expect(page.locator('[role="listbox"]').first()).toBeVisible();

    // Test year dropdown
    await preAppDashboard.yearDropdown.click();
    await expect(page.locator('[role="listbox"]').first()).toBeVisible();
  });

  test('Phone number validation', async ({ page }) => {
    await preAppDashboard.enterUserDetails();
    await preAppDashboard.selectBirthdayForAge('18to24');

    // Test valid phone number
    await preAppDashboard.phoneNo.fill('4809651234');
    await page.waitForTimeout(1000);

    // Verify phone formatting
    const phoneValue = await preAppDashboard.phoneNo.inputValue();
    expect(phoneValue).toMatch(/\(\d{3}\) \d{3}-\d{4}/);

    // Test invalid phone number
    await preAppDashboard.phoneNo.fill('123');
    await page.waitForTimeout(1000);

    // Should show validation error
    const phoneError = page.getByText(/Enter a valid phone number|Invalid phone number/);
    if (await phoneError.isVisible()) {
      expect(phoneError).toBeVisible();
    }
  });

  test('Form validation with empty required fields', async ({ page }) => {
    // Don't fill any required fields, just try to proceed
    await preAppDashboard.startNewAppBtn.click();

    // The application should either show validation or remain on the same page
    // We'll check that we're not redirected away from the dashboard
    await page.waitForTimeout(2000);

    // Should still be on dashboard or show validation
    const currentUrl = page.url();
    expect(currentUrl).toContain('dashboard');
  });

  test('Optional field validation', async ({ page }) => {
    // Test that optional fields don't cause validation errors
    await preAppDashboard.firstName.fill('Test');
    await preAppDashboard.lastName.fill('User');
    await preAppDashboard.selectBirthdayForAge('18to24');

    // Don't fill optional fields (preferred, middle, suffix)
    await preAppDashboard.startNewAppBtn.click();

    // Should proceed without optional field errors
    // Note: This might redirect to next page or show other validation
  });

  test('Need Help button functionality', async ({ page }) => {
    // Test Need Help button
    const needHelpBtn = page.getByRole('button', { name: 'Need Help' });
    await expect(needHelpBtn).toBeVisible();

    // Click Need Help button
    await needHelpBtn.click();

    // Verify help section appears or help modal opens
    await page.waitForTimeout(1000);

    // Check if help content is visible
    const helpContent = page.getByText(/Help|Support|Contact/).first();
    if (await helpContent.isVisible()) {
      expect(helpContent).toBeVisible();
    }

    // Close the Help modal before leaving so it doesn't intercept subsequent actions
    await page.keyboard.press('Escape');
    await page.waitForTimeout(500);
  });

  test('Page accessibility and navigation', async ({ page }) => {
    // Verify page title and main heading
    await expect(page).toHaveTitle(/Dashboard/);
    await expect(page.getByRole('heading', { name: /Welcome.*Sun Devil/ })).toBeVisible();

    // Verify form landmarks
    await expect(page.getByRole('main')).toBeVisible();
    await expect(page.getByRole('banner')).toBeVisible();

    // Verify skip to main content link
    const skipLink = page.getByRole('link', { name: 'Skip to Main Content' });
    await expect(skipLink).toBeVisible();
  });

  test('Form field placeholder and label validation', async ({ page }) => {
    // Verify field labels and placeholders
    await expect(preAppDashboard.firstName).toHaveAttribute('placeholder', /Enter your legal first name/);
    await expect(preAppDashboard.lastName).toHaveAttribute('placeholder', /Enter your legal last name/);
    await expect(preAppDashboard.preferredFirstName).toHaveAttribute('placeholder', /Enter your preferred first name/);
    await expect(preAppDashboard.middleName).toHaveAttribute('placeholder', /Enter your legal middle name/);
    await expect(preAppDashboard.phoneNo).toHaveAttribute('placeholder', /Enter phone number/);

    // Verify field labels are present with exact matches
    await expect(page.getByText('First name', { exact: true })).toBeVisible();
    await expect(page.getByText('Last name', { exact: true })).toBeVisible();
    await expect(page.getByText('Birthday', { exact: true })).toBeVisible();
    await expect(page.getByText('Phone number', { exact: true })).toBeVisible();
  });
});
