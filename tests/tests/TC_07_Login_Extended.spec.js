// FILE: tests/tests/TC_07_Login_Extended.spec.js
const { test, expect } = require('@playwright/test');
const { LogInPage } = require('../pages/LogInPage');

test.describe('TC_07 - Extended Login Tests', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LogInPage(page);
    await loginPage.navigate();
  });

  test('ASURITE login redirect validation', async ({ page }) => {
    // Test ASURITE login button redirects to correct ASU login page
    await loginPage.loginWithAsurite();
    
    // Verify we're redirected to ASU Sign In page
    await expect(page).toHaveURL(/weblogin\.asu\.edu/);
    await expect(page.getByRole('link', { name: 'Arizona State University' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
    
    // Verify ASURITE login form elements
    await expect(page.getByLabel('ASURITE User ID')).toBeVisible();
    await expect(page.getByLabel('Password')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Sign In', exact: true })).toBeVisible();
  });

  test('ASURITE login page elements validation', async ({ page }) => {
    // Navigate to ASURITE login
    await loginPage.loginWithAsurite();
    
    // Verify all expected elements are present
    await expect(page.getByRole('link', { name: 'Arizona State University' })).toBeVisible();
    await expect(page.getByText('ASURITE User ID')).toBeVisible();
    await expect(page.getByLabel('Password')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Sign In', exact: true })).toBeVisible();
    
    // Verify additional options
    await expect(page.getByRole('button', { name: 'Sign In with your Passkey' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Create a Passkey' })).toBeVisible();
    await expect(page.getByRole('checkbox', { name: 'Remember my User ID' })).toBeVisible();
    
    // Verify help links
    await expect(page.getByRole('link', { name: 'Activate' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'request an ID' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Forgot ID / password?' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Help Center' })).toBeVisible();
  });

  test('ASURITE login password visibility toggle', async ({ page }) => {
    // Navigate to ASURITE login
    await loginPage.loginWithAsurite();
    
    // Verify password toggle functionality
    const passwordField = page.getByLabel('Password');
    const toggleButton = page.getByRole('button', { name: 'Toggle Password' });
    
    await expect(passwordField).toHaveAttribute('type', 'password');
    await toggleButton.click();
    await expect(passwordField).toHaveAttribute('type', 'text');
    await toggleButton.click();
    await expect(passwordField).toHaveAttribute('type', 'password');
  });

  test('Login form field validation', async ({ page }) => {
    // Test regular login form field validation
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.logInButton).toBeVisible();
    
    // Check for reset password link
    const resetPasswordLink = page.getByRole('link', { name: 'Reset password' });
    await expect(resetPasswordLink).toBeVisible();
    
    // Check for create account link
    const createAccLink = page.getByRole('link', { name: 'Create an account' });
    await expect(createAccLink).toBeVisible();
    
    // Check for ASURITE login button
    await expect(loginPage.loginWithAsuriteBtn).toBeVisible();
  });

  test('Login page accessibility elements', async ({ page }) => {
    // Verify accessibility elements
    await expect(page.getByRole('heading', { name: 'Log in to continue' })).toBeVisible();
    await expect(page.getByText('New user?')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Create an account' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Reset password' })).toBeVisible();
    
    // Verify placeholder text
    await expect(loginPage.emailInput).toHaveAttribute('placeholder', 'Enter your email');
    await expect(loginPage.passwordInput).toHaveAttribute('placeholder', 'Enter password');
  });

  test('Return to login from external pages', async ({ page }) => {
    // Navigate to ASURITE login
    await loginPage.loginWithAsurite();
    
    // Go back to original login page
    await page.goBack();
    
    // Verify we're back on the original login page
    await expect(page).toHaveURL(/user\/login/);
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
  });
});
