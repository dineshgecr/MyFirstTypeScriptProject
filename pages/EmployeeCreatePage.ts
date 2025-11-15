import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { EmployeeData } from '../utils/testData';

export class EmployeeCreatePage extends BasePage {
  private nameField: string = 'input[name="Name"]';
  private salaryField: string = 'input[name="Salary"]';
  private durationWorkedField: string = 'input[name="DurationWorked"]';
  private gradeDropdown: string = 'select[name="Grade"]';
  private emailField: string = 'input[name="Email"]';
  private createButton: string = 'input[type="submit"]';
  private backToListLink: string = 'a:has-text("Back to List")';

  constructor(page: Page) {
    super(page);
  }

  async fillEmployeeDetails(employeeData: EmployeeData): Promise<void> {
    await this.fill(this.nameField, employeeData.name);
    await this.fill(this.salaryField, employeeData.salary);
    await this.fill(this.durationWorkedField, employeeData.durationWorked);
    await this.selectOption(this.gradeDropdown, employeeData.grade);
    await this.fill(this.emailField, employeeData.email);
  }

  async createEmployee(employeeData: EmployeeData): Promise<void> {
    await this.fillEmployeeDetails(employeeData);
    await this.click(this.createButton);
    await this.page.waitForLoadState('networkidle');
  }

  async isCreatePageDisplayed(): Promise<boolean> {
    return await this.isVisible(this.nameField);
  }

  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }
}
