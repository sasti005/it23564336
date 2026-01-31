import { Page, Locator } from '@playwright/test';

export class TransliterationPage {
  readonly page: Page;
  readonly inputField: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inputField = page.locator('#transliterateTextarea');
  }

  async goto() {
    await this.page.goto('https://tamil.changathi.com/');
    await this.page.waitForLoadState('networkidle');
  }

  async enterInput(text: string) {
    await this.inputField.clear();
    await this.page.waitForTimeout(200);
    await this.inputField.type(text, { delay: 30 });
    await this.page.keyboard.press('Space');
    await this.page.waitForTimeout(500);
  }

  async getOutput(): Promise<string> {
    return await this.inputField.inputValue();
  }

  async isVisible(): Promise<boolean> {
    return await this.inputField.isVisible();
  }

  async isEnabled(): Promise<boolean> {
    return await this.inputField.isEnabled();
  }

  async isFocused(): Promise<boolean> {
    return await this.inputField.isFocused();
  }

  async clear() {
    await this.inputField.clear();
    await this.page.waitForTimeout(200);
  }
}
