// FILE: tests/pages/MyHighSchoolGradesPage.js
const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class MyHighSchoolGradesPage extends BasePage {
  constructor(page) {
    super(page);

    this.pageTitle = page.getByText('My high school grades');
    this.selfReportCards = page.getByRole('heading', { name: /Self-report|Transcripts/ });
    this.gradesCards = page.getByRole('radio', { name: /Self-report|Transcripts/ });
    this.continueBtn = page.getByRole('button', { name: 'Continue' });

    // GPA
    this.unweightedGPA = page.getByLabel('Unweighted GPA');
    this.gpaScaleDD = page.locator('#group-gpa-scale');
    this.gradingSystemDD = page.locator('#grading_system_select');
    this.classRank = page.getByLabel('Class rank');
    this.classSize = page.getByLabel('Class size');

    // Course work
    this.academicYearDD = page.locator('#new_add_academic_year');
    this.senior12 = page.getByRole('option', { name: 'Senior/12' });
    this.courseNameDD = page.locator('#new_course_name');
    this.courseTitle = page.getByLabel('Course title');
    this.durationDD = page.locator('#new_select_duration');
    this.courseLevelDD = page.locator('#new_new_course_name');
    this.saveCourseBtn = page.getByRole('button', { name: 'Save course' });
    this.gradeFields = page.locator("[data-cy='my-high-school-grades-course-works-grade-fields']");

    // Errors
    this.errorUnweightedGPA = page.getByText('required field');
    this.errorGpaScale = page.getByText('select an option for GPA scale');
    this.errorGradingSystem = page.getByText('select an option for grading system');
    this.errorAtLeastOneCourse = page.getByText('at least one course for senior year');

    // NDG/VUS alert
    this.ndgVusAlert = page.locator("[data-cy='my-high-school-grades-skip-alert-message']");

    this.dropdownOptions = page.getByRole('option');
  }

  async validateMyHighSchoolGradePage() {
    await expect(this.pageTitle).toBeVisible();
    console.log('My high school grades page is displayed.');
  }

  /**
   * Fill GPA information
   */
  async fillGPAInfo(gpa = '3.5') {
    await this.unweightedGPA.fill(gpa);

    // Select GPA scale
    await this.gpaScaleDD.click();
    const scaleCount = await this.dropdownOptions.count();
    if (scaleCount > 0) {
      await this.dropdownOptions.first().click();
    }

    // Select grading system
    await this.gradingSystemDD.click();
    const gradingCount = await this.dropdownOptions.count();
    if (gradingCount > 0) {
      await this.dropdownOptions.first().click();
    }
  }

  /**
   * Fill class rank and size
   */
  async fillClassRankAndSize(rank = '10', size = '200') {
    await this.classRank.fill(rank);
    await this.classSize.fill(size);
  }

  /**
   * Add a senior year course
   */
  async addSeniorYearCourse() {
    await this.academicYearDD.click();
    await this.senior12.click();

    // Select course name
    await this.courseNameDD.click();
    const courseCount = await this.dropdownOptions.count();
    if (courseCount > 0) {
      await this.dropdownOptions.first().click();
    }

    // Select duration
    await this.durationDD.click();
    const durationCount = await this.dropdownOptions.count();
    if (durationCount > 0) {
      await this.dropdownOptions.first().click();
    }

    await this.saveCourseBtn.click();
  }

  /**
   * Check NDG/VUS flow (skip alert)
   */
  async checkNDGVUSFlow() {
    const alertVisible = await this.ndgVusAlert.isVisible();
    if (alertVisible) {
      const alertText = await this.ndgVusAlert.textContent();
      console.log(`NDG/VUS Alert: ${alertText}`);
    }
  }

  /**
   * Click continue
   */
  async clickContinue() {
    await this.continueBtn.click();
  }
}

module.exports = { MyHighSchoolGradesPage };
