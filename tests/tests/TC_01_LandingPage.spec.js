// FILE: tests/tests/TC_01_LandingPage.spec.js
const { test, expect } = require('@playwright/test');
const { LandingPage } = require('../pages/LandingPage');
const { CreateAccountPage } = require('../pages/CreateAccountPage');
const { FooterLinksPage } = require('../pages/FooterLinksPage');

test.describe('TC_01 - Landing Page Tests', () => {
  let landingPage;
  let createAccountPage;
  let footerLinksPage;

  test.beforeEach(async ({ page }) => {
    landingPage = new LandingPage(page);
    createAccountPage = new CreateAccountPage(page);
    footerLinksPage = new FooterLinksPage(page);
    await landingPage.navigate();
  });

  test('Validate footer links', async ({ page }) => {
    await footerLinksPage.validateFooterLinks();
  });

  test('Choose In-person MOL', async ({ page }) => {
    const selectedMOL = await landingPage.inPersonMOL();
    expect(selectedMOL).toBeTruthy();
  });

  test('Choose Online MOL', async ({ page }) => {
    const selectedMOL = await landingPage.onlineMOL();
    expect(selectedMOL).toBeTruthy();
  });

  test('Choose Random MOL', async ({ page }) => {
    const selectedMOL = await landingPage.randomMOL();
    expect(selectedMOL).toBeTruthy();
  });

  test('Associate or Bachelor degree type selection', async ({ page }) => {
    await landingPage.randomMOL();
    await landingPage.assOrBachDegreeType();
  });

  test('NDG/VUS degree type flow', async ({ page }) => {
    await landingPage.onlineMOL();
    await landingPage.ndgVusDegreeType();
  });

  test('Create random account', async ({ page }) => {
    await landingPage.onlineMOL();
    await landingPage.ndgVusDegreeType();
    const { email, password } = await landingPage.createRandomAccount();
    expect(email).toContain('@test.asu.edu');
  });

  test('Validate Log In button', async ({ page }) => {
    await landingPage.validateLogIn();
  });

  test('Validate View App Details', async ({ page }) => {
    await landingPage.viewAppDetails();
  });
});
