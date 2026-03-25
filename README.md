# UG App Test Automation - Playwright

This repository contains the Playwright-based test automation suite for the ASU Undergrad (UG) Application. It has been migrated from a Selenium/TestNG framework to leverage Playwright's speed, reliability, and modern features.

## Project Structure

```text
├── tests/
│   ├── pages/          # Page Object Model (POM) classes
│   │   ├── BasePage.js      # Parent class with common utilities
│   │   ├── LogInPage.js     # Login page actions and locators
│   │   ├── LandingPage.js   # Landing page actions and locators
│   │   └── ...              # Other page-specific classes
│   └── tests/          # Test specification files (specs)
│       ├── TC_01_LandingPage.spec.js
│       ├── TC_08_PreAppDashboard_Extended.spec.js
│       ├── TC_09_MyInformation.spec.js
│       └── ...
├── playwright.config.js # Playwright configuration file
├── package.json         # Project dependencies and scripts
└── README.md            # Project documentation
```

## Setup Instructions

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd undergrad-Playwright
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Install Playwright Browsers:**
    ```bash
    npx playwright install chromium
    ```

## Running Tests

You can run tests using the following NPM scripts:

*   **Run all tests:**
    ```bash
    npm test
    ```

*   **Run tests in headed mode (visible browser):**
    ```bash
    npm run test:headed
    ```

*   **Run tests in UI mode (interactive):**
    ```bash
    npm run test:ui
    ```

*   **Run a specific test file:**
    ```bash
    npx playwright test tests/tests/TC_09_MyInformation.spec.js
    ```

*   **Debug tests:**
    ```bash
    npm run test:debug
    ```

## Page Object Model (POM) Setup

This project follows the **Page Object Model** design pattern to ensure maintainability and reusability.

### 1. BasePage (`tests/pages/BasePage.js`)
The `BasePage` serves as the parent class for all page objects. It contains common methods such as:
*   `navigate(path)`: Navigates to a specific URL path.
*   `waitForLoaderToDisappear()`: Waits for the application's loading overlay.
*   `scrollDown()` / `scrollUp()`: JavaScript-based scrolling.
*   `handleCookieBanner()`: Automatically handles cookie consent popups.

### 2. Page Classes (e.g., `LogInPage.js`, `MyInformationPage.js`)
Each page class extends `BasePage` and follows this structure:

*   **Constructor:** Defines all the locators for the page using Playwright's `page.getBy...` methods.
*   **Methods:** Implements high-level actions (e.g., `validLogIn`, `selectLegalSex`) that combine multiple low-level interactions.

**Example Locators Strategy:**
We prioritize resilient locators like `getByRole`, `getByLabel`, and `getByPlaceholder`. For complex components like HeadlessUI components, we use scoping (e.g., `getByRole('radiogroup').getByRole('radio').first()`) to avoid ambiguity.

### 3. Test Specs (`tests/tests/*.spec.js`)
Tests are written using Playwright's `test` and `expect` blocks.
*   **`beforeEach`**: Typically handles page initialization and common setup (like logging in).
*   **Assertions**: Uses standard Playwright assertions like `expect(locator).toBeVisible()`.

## Best Practices for Reliability

*   **Avoid Fixed Timeouts:** Use `waitForURL`, `waitForSelector`, or `waitForLoadState` instead of `page.waitForTimeout()`.
*   **Idempotent Actions:** Check state before interacting (e.g., `if (!isChecked) await checkbox.click()`) to prevent accidental toggling.
*   **Scoped Locators:** When multiple similar elements exist, scope your search to a parent container (e.g., a specific `radiogroup` or `section`).
*   **HeadlessUI Handling:** For components that render multiple DOM elements per option, use `.first()` or specific attributes to target the visible interaction element.

## Reporting

After running tests, a Playwright HTML report is generated. To view it:
```bash
npm run report
```
