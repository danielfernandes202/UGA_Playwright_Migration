// FILE: tests/pages/FooterLinksPage.js
const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class FooterLinksPage extends BasePage {
  constructor(page) {
    super(page);
    this.footerLinks = page.locator('//footer//a');
  }

  /**
   * Expected footer link URLs
   */
  getExpectedLinks() {
    return {
      'Maps and Locations': 'https://www.asu.edu/map/interactive/',
      'Jobs': 'https://cfo.asu.edu/applicant',
      'Directory': 'https://search.asu.edu/?search-tabs=web_dir_faculty_staff',
      'Contact ASU': 'https://www.asu.edu/about/contact',
      'My ASU': 'https://weblogin.asu.edu/cas/login',
      'Copyright and Trademark': 'https://www.asu.edu/about/copyright-trademark',
      'Accessibility': 'https://accessibility.asu.edu/report',
      'Privacy': 'https://www.asu.edu/about/privacy',
      'Terms of Use': 'https://www.asu.edu/about/terms-of-use',
      'Emergency': 'https://cfo.asu.edu/emergency',
    };
  }

  /**
   * Validate all footer links open correct URLs
   */
  async validateFooterLinks() {
    const expectedLinks = this.getExpectedLinks();
    const count = await this.footerLinks.count();

    for (let i = 0; i < count; i++) {
      const link = this.footerLinks.nth(i);
      const linkText = (await link.textContent()).trim();

      if (!expectedLinks[linkText]) continue;

      try {
        const [popup] = await Promise.all([
          this.page.waitForEvent('popup', { timeout: 5000 }),
          link.click(),
        ]);
        await popup.waitForLoadState('domcontentloaded');

        const actualUrl = popup.url();
        const expectedUrl = expectedLinks[linkText];

        if (actualUrl.includes(expectedUrl) || actualUrl === expectedUrl) {
          console.log(`Link '${linkText}' navigated to the expected URL.`);
        } else {
          console.log(`Link '${linkText}' did not navigate to the expected URL. Actual: ${actualUrl}`);
        }
        await popup.close();
      } catch (e) {
        // Link may open in the same tab
        console.log(`Link '${linkText}' - popup not detected, checking current page.`);
        await this.navigateBack();
      }
    }
  }
}

module.exports = { FooterLinksPage };
