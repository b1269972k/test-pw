import { Page } from '@playwright/test';


export class MFAPage {
  readonly page: Page;
  readonly codeTextbox;
  readonly verifyButton;


  constructor(page: Page) {
    this.page = page;
    this.codeTextbox = page.locator('#token');
    this.verifyButton = page.locator('#login');
  }
}

