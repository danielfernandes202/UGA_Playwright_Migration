// FILE: tests/tests/TC_03_ResetPassword.spec.js
const { test, expect } = require('@playwright/test');
const { LogInPage } = require('../pages/LogInPage');
const { ResetPasswordPage } = require('../pages/ResetPasswordPage');

test.describe('TC_03 - Reset Password Tests', () => {
  let loginPage;
  let resetPasswordPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LogInPage(page);
    resetPasswordPage = new ResetPasswordPage(page);
    await loginPage.navigate();
  });

  test('Reset password link navigation', async ({ page }) => {
    await resetPasswordPage.clickResetPassword();
    await resetPasswordPage.validateResetPassword();
  });

  test('Reset password email verification', async ({ page }) => {
    await resetPasswordPage.clickResetPassword();
    await resetPasswordPage.resetPasswordEmailVerify('test@test.asu.edu');
    await resetPasswordPage.setNewPasswordVerify();
  });

  test('Return to login from reset password', async ({ page }) => {
    await resetPasswordPage.clickResetPassword();
    await resetPasswordPage.backToLogin();
    await expect(page).toHaveURL(/user\/login/);
  });
});
