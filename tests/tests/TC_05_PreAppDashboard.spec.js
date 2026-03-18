// FILE: tests/tests/TC_05_PreAppDashboard.spec.js
const { test, expect } = require('@playwright/test');
const { LandingPage } = require('../pages/LandingPage');
const { VerifyEmailPage } = require('../pages/VerifyEmailPage');
const { LogInPage } = require('../pages/LogInPage');
const { PreAppDashboardPage } = require('../pages/PreAppDashboardPage');

test.describe('TC_05 - Pre-App Dashboard Tests', () => {
  let landingPage;
  let verifyEmailPage;
  let loginPage;
  let preAppDashboard;

  test.beforeEach(async ({ page }) => {
    landingPage = new LandingPage(page);
    verifyEmailPage = new VerifyEmailPage(page);
    loginPage = new LogInPage(page);
    preAppDashboard = new PreAppDashboardPage(page);
  });

  test('Validate pre-app submission page', async ({ page }) => {
    // Create account and navigate to dashboard
    await landingPage.navigate();
    await landingPage.onlineMOL();
    await landingPage.ndgVusDegreeType();
    const { email, password } = await landingPage.createRandomAccount();

    // Navigate through verify email to login
    await verifyEmailPage.loginInVerify();
    await loginPage.validLogIn(email, password);

    // Validate dashboard page
    await preAppDashboard.validatePreAppPage();
  });

  test('Enter user names on pre-app dashboard', async ({ page }) => {
    await landingPage.navigate();
    await landingPage.onlineMOL();
    await landingPage.ndgVusDegreeType();
    const { email, password } = await landingPage.createRandomAccount();
    await verifyEmailPage.loginInVerify();
    await loginPage.validLogIn(email, password);
    await preAppDashboard.validatePreAppPage();

    await preAppDashboard.enterUserDetails();
    await preAppDashboard.checkOptionalTags();
  });

  test('Select random birthday', async ({ page }) => {
    await landingPage.navigate();
    await landingPage.onlineMOL();
    await landingPage.ndgVusDegreeType();
    const { email, password } = await landingPage.createRandomAccount();
    await verifyEmailPage.loginInVerify();
    await loginPage.validLogIn(email, password);
    await preAppDashboard.validatePreAppPage();

    await preAppDashboard.enterUserDetails();
    const dob = await preAppDashboard.selectBirthdayForAge('18to24');
    expect(dob).toBeTruthy();
  });

  test('Enter US phone number', async ({ page }) => {
    await landingPage.navigate();
    await landingPage.onlineMOL();
    await landingPage.ndgVusDegreeType();
    const { email, password } = await landingPage.createRandomAccount();
    await verifyEmailPage.loginInVerify();
    await loginPage.validLogIn(email, password);
    await preAppDashboard.validatePreAppPage();

    await preAppDashboard.enterUserDetails();
    await preAppDashboard.selectBirthdayForAge('18to24');
    await preAppDashboard.enterUSPhoneNumber();
  });

  test('Start new application', async ({ page }) => {
    await landingPage.navigate();
    await landingPage.onlineMOL();
    await landingPage.ndgVusDegreeType();
    const { email, password } = await landingPage.createRandomAccount();
    await verifyEmailPage.loginInVerify();
    await loginPage.validLogIn(email, password);
    await preAppDashboard.validatePreAppPage();

    await preAppDashboard.enterUserDetails();
    await preAppDashboard.selectBirthdayForAge('18to24');
    await preAppDashboard.enterUSPhoneNumber();
    await preAppDashboard.startNewApplication();
  });
});
