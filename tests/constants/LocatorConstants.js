// FILE: tests/constants/LocatorConstants.js

/**
 * Centralized locator constants for frequently used elements
 * This improves maintainability and reduces duplication across page objects
 */

// Common button locators
const BUTTONS = {
  CONTINUE: 'Continue',
  SAVE: 'Save',
  SAVE_AND_CONTINUE: 'Save and Continue',
  CREATE_ACCOUNT: 'Create account',
  LOG_IN: 'Log in',
  CANCEL: 'Cancel',
  SUBMIT: 'Submit',
  SEND_CODE: 'Send code',
  RESET_PASSWORD: 'Reset password',
  START_NEW_APPLICATION: 'Start new application'
};

// Common link locators
const LINKS = {
  CREATE_ACCOUNT_HERE: 'create an account here',
  LOG_IN_HERE: 'Log in',
  RESET_PASSWORD: 'Reset password',
  RETURN_TO_LOGIN: 'Return to login screen',
  PROVIDE_FEEDBACK: 'Provide feedback',
  NEED_HELP: 'Need help?'
};

// Common heading locators
const HEADINGS = {
  APPLICATION_DETAILS: 'Application details',
  VERIFY_YOUR_EMAIL: 'Verify your email',
  LOG_IN_TO_CONTINUE: 'Log in to continue',
  MY_INFORMATION: 'My information'
};

// Common validation message locators
const VALIDATION_MESSAGES = {
  INVALID_EMAIL_FORMAT: 'Invalid email format.',
  EMAIL_NOT_FOUND: 'Email not found.',
  INCORRECT_EMAIL_OR_PASSWORD: 'Incorrect email or password.',
  EMAIL_DOES_NOT_MATCH: 'Email does not match.',
  PASSWORD_TOO_SHORT: 'The password must be at least 10 characters long.',
  REQUIRED_FIELD: 'This is a required field'
};

// Common form field locators
const FORM_FIELDS = {
  EMAIL: 'Email',
  CONFIRM_EMAIL: 'Confirm Email',
  PASSWORD: 'Password',
  CONFIRM_PASSWORD: 'Confirm Password',
  FIRST_NAME: 'First name',
  LAST_NAME: 'Last name',
  PHONE_NUMBER: 'Phone number'
};

// Common data-testid attributes
const DATA_TESTIDS = {
  MOL_SELECTION_TITLE: 'mol-selection-title',
  VERIFY_EMAIL_DISPLAY: 'verify-email-display',
  USER_CREATE_ACCOUNT_ALERT: 'user-create-account-alert'
};

// Common role-based locators
const ROLES = {
  RADIO_BUTTON: 'radio',
  COMBOBOX: 'combobox',
  TEXTBOX: 'textbox',
  BUTTON: 'button',
  LINK: 'link',
  HEADING: 'heading'
};

module.exports = {
  BUTTONS,
  LINKS,
  HEADINGS,
  VALIDATION_MESSAGES,
  FORM_FIELDS,
  DATA_TESTIDS,
  ROLES
};
