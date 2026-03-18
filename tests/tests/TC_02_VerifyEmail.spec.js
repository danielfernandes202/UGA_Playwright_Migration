// FILE: tests/tests/TC_02_VerifyEmail.spec.js
const { test, expect } = require('@playwright/test');
const { LandingPage } = require('../pages/LandingPage');
const { VerifyEmailPage } = require('../pages/VerifyEmailPage');

test.describe('TC_02 - Verify Email Tests', () => {
  let landingPage;
  let verifyEmailPage;
  let registeredEmail;

  test.beforeEach(async ({ page }) => {
    landingPage = new LandingPage(page);
    verifyEmailPage = new VerifyEmailPage(page);
  });

  test('Verify email after account creation', async ({ page }) => {
    // Navigate and create account
    await landingPage.navigate();
    await landingPage.onlineMOL();
    await landingPage.ndgVusDegreeType();
    const { email } = await landingPage.createRandomAccount();
    registeredEmail = email;

    // Verify email page is displayed
    await verifyEmailPage.verifyEmailPage();
    await verifyEmailPage.verifyEmail(registeredEmail);
  });

  test('Verify email page - Login button validation', async ({ page }) => {
    await landingPage.navigate();
    await landingPage.onlineMOL();
    await landingPage.ndgVusDegreeType();
    await landingPage.createRandomAccount();

    await verifyEmailPage.loginInVerify();
    await verifyEmailPage.loginValidation();
  });

  test('Verify email page - App details check', async ({ page }) => {
    await landingPage.navigate();
    await landingPage.onlineMOL();
    await landingPage.ndgVusDegreeType();
    await landingPage.createRandomAccount();

    await verifyEmailPage.appDetailsCheck();
  });
});
