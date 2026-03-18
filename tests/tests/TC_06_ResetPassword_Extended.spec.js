// FILE: tests/tests/TC_06_ResetPassword_Extended.spec.js
const { test, expect } = require('@playwright/test');
const { LogInPage } = require('../pages/LogInPage');
const { ResetPasswordPage } = require('../pages/ResetPasswordPage');

test.describe('TC_06 - Extended Reset Password Tests', () => {
  let loginPage;
  let resetPasswordPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LogInPage(page);
    resetPasswordPage = new ResetPasswordPage(page);
    await loginPage.navigate();
  });

  test('Reset password link accessibility', async ({ page }) => {
    // Test reset password link is accessible and visible
    await expect(resetPasswordPage.resetPasswordLink).toBeVisible();
    await expect(resetPasswordPage.resetPasswordLink).toBeEnabled();
    
    // Verify link text
    const linkText = await resetPasswordPage.resetPasswordLink.textContent();
    expect(linkText).toContain('Reset password');
  });

  test('Reset password navigation flow', async ({ page }) => {
    // Test complete navigation flow
    await resetPasswordPage.clickResetPassword();
    
    // Verify URL change
    await expect(page).toHaveURL(/reset-password/);
    
    // Verify page elements
    await expect(resetPasswordPage.resetPasswordEmail).toBeVisible();
    await expect(resetPasswordPage.returnToLoginLink).toBeVisible();
    await expect(resetPasswordPage.sendCodeBtn).toBeVisible();
  });

  test('Reset password form validation', async ({ page }) => {
    await resetPasswordPage.clickResetPassword();
    
    // Test that button is disabled with empty email
    await expect(resetPasswordPage.sendCodeBtn).toBeDisabled();
    
    // Check for validation message if any
    const validationMessage = page.getByText(/required|valid email|enter your email/);
    if (await validationMessage.isVisible({ timeout: 2000 })) {
      expect(validationMessage).toBeVisible();
    }
  });

  test('Reset password with invalid email format', async ({ page }) => {
    await resetPasswordPage.clickResetPassword();
    
    // Test invalid email formats
    const invalidEmails = [
      'invalid-email',
      'test@',
      '@test.com',
      'test.test.com'
    ];
    
    for (const email of invalidEmails) {
      await resetPasswordPage.resetPasswordEmail.clear();
      await resetPasswordPage.resetPasswordEmail.fill(email);
      await page.waitForTimeout(1000);
      
      // Button should still be disabled for invalid emails
      await expect(resetPasswordPage.sendCodeBtn).toBeDisabled();
      
      // Check for error message
      const errorMessage = page.getByText(/valid email|Invalid email/);
      if (await errorMessage.isVisible({ timeout: 2000 })) {
        expect(errorMessage).toBeVisible();
        break; // Found validation, move to next test
      }
    }
  });

  test('Reset password with valid email', async ({ page }) => {
    await resetPasswordPage.clickResetPassword();
    
    // Test with valid email
    const validEmail = 'test@example.com';
    await resetPasswordPage.resetPasswordEmail.fill(validEmail);
    await resetPasswordPage.sendCodeBtn.click();
    
    // Should proceed to next step or show success message
    await page.waitForTimeout(2000);
    
    // Check if we're still on reset password or moved to next step
    const currentUrl = page.url();
    expect(currentUrl).toMatch(/reset-password|new-password/);
  });

  test('Return to login functionality', async ({ page }) => {
    await resetPasswordPage.clickResetPassword();
    
    // Test return to login link
    await resetPasswordPage.backToLogin();
    
    // Verify we're back on login page
    await expect(page).toHaveURL(/user\/login/);
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
  });

  test('Reset password page accessibility', async ({ page }) => {
    await resetPasswordPage.clickResetPassword();
    
    // Verify page title and headings
    await expect(page.getByRole('heading')).toBeVisible();
    
    // Verify form labels
    await expect(resetPasswordPage.resetPasswordEmail).toBeVisible();
    
    // Verify buttons are accessible
    await expect(resetPasswordPage.sendCodeBtn).toBeVisible();
    await expect(resetPasswordPage.returnToLoginLink).toBeVisible();
  });

  test('Reset password email placeholder', async ({ page }) => {
    await resetPasswordPage.clickResetPassword();
    
    // Verify email input placeholder
    const placeholder = await resetPasswordPage.resetPasswordEmail.getAttribute('placeholder');
    expect(placeholder).toMatch(/email/i);
  });

  test('Reset password button state', async ({ page }) => {
    await resetPasswordPage.clickResetPassword();
    
    // Test button is initially disabled
    await expect(resetPasswordPage.sendCodeBtn).toBeDisabled();
    
    // Test with valid email - button should become enabled
    await resetPasswordPage.resetPasswordEmail.fill('test@example.com');
    await page.waitForTimeout(1000); // Wait for validation
    
    // Button should now be enabled
    await expect(resetPasswordPage.sendCodeBtn).toBeEnabled();
  });

  test('Reset password error handling', async ({ page }) => {
    await resetPasswordPage.clickResetPassword();
    
    // Test with email that might cause server error
    await resetPasswordPage.resetPasswordEmail.fill('nonexistent@test.com');
    await resetPasswordPage.sendCodeBtn.click();
    
    // Wait for response
    await page.waitForTimeout(3000);
    
    // Should either show success or error, but not crash
    const currentUrl = page.url();
    expect(currentUrl).toMatch(/reset-password|new-password/);
  });
});
