import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  private usernameField: string = 'input[name="UserName"]';
  private passwordField: string = 'input[name="Password"]';
  private loginButton: string = 'input[type="submit"]';

  constructor(page: Page) {
    super(page);
  }

  async login(username: string, password: string): Promise<void> {
    await this.fill(this.usernameField, username);
    await this.fill(this.passwordField, password);
    await this.click(this.loginButton);
    await this.page.waitForLoadState('networkidle');
  }

  async navigateToLoginPage(): Promise<void> {
    await this.goto('/Account/Login');
  }
}
