// FILE: tests/tests/TC_04_LoginPage.spec.js
const { test, expect } = require('@playwright/test');
const { LogInPage } = require('../pages/LogInPage');

test.describe('TC_04 - Login Tests', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LogInPage(page);
    await loginPage.navigate();
  });

  test('Login with ASURITE', async ({ page }) => {
    await loginPage.loginWithAsurite();
    await loginPage.validateLoginWithAsurite();
  });

  test('Login with invalid email format', async ({ page }) => {
    await loginPage.logIn('invalidemail', 'somepassword');
    await loginPage.validateEmail('invalidemail', 'somepassword');
  });

  test('Login with valid email but invalid password', async ({ page }) => {
    await loginPage.logIn('test@test.com', 'short');
    await loginPage.validateEmail('test@test.com', 'short');
  });

  test('Login with valid email and valid password format', async ({ page }) => {
    await loginPage.logIn('test@test.com', 'Testing10!ABC');
    await loginPage.validateEmail('test@test.com', 'Testing10!ABC');
  });
});
