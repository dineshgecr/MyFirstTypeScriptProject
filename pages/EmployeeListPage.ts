import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class EmployeeListPage extends BasePage {
  private employeeListLink: string = 'a:has-text("Employee List")';
  private createNewButton: string = 'a:has-text("Create New")';
  private employeeTable: string = 'table';
  private searchNameField: string = 'input[placeholder="Search Name"]';
  private searchButton: string = 'button:has-text("Search")';

  constructor(page: Page) {
    super(page);
  }

  async navigateToEmployeeList(): Promise<void> {
    await this.click(this.employeeListLink);
    await this.page.waitForLoadState('networkidle');
  }

  async clickCreateNewButton(): Promise<void> {
    await this.click(this.createNewButton);
    await this.page.waitForLoadState('networkidle');
  }

  async searchEmployee(name: string): Promise<void> {
    await this.fill(this.searchNameField, name);
    await this.click(this.searchButton);
    await this.page.waitForLoadState('networkidle');
  }

  async isTableVisible(): Promise<boolean> {
    return await this.isVisible(this.employeeTable);
  }

  async getEmployeeCount(): Promise<number> {
    const rows = await this.page.locator('table tbody tr').count();
    return rows;
  }
}
