import { Page, APIRequestContext } from '@playwright/test';
import env from "../environments";
import Urls from '../api/urls';
import { MFAPage } from './mfa-page';
import { createBasicContentHeader, createBearerHeader } from '../api/headers';


export class ManagerPortalLoginPage {
  readonly page: Page;
  readonly request: APIRequestContext;
  readonly username;
  readonly password;
  readonly loginButton;
  readonly urls;
  readonly mfaPage;

  constructor(page: Page, request: APIRequestContext) {
    this.page = page;
    this.request = request;
    this.username = page.locator('#username');
    this.password = page.locator('#password');
    this.loginButton = page.locator('#proceed');
    this.urls = new Urls();
    this.mfaPage = new MFAPage(page);
  }

  async goto() {
    await this.page.goto(`https://manager-${env}.everbridge.net`);
  }

  async login(username: string, password: string, mfaEnabled: boolean = true): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();

    if (mfaEnabled) {
      const jwtJson = this.urls.createJwtJson(username);
      const jwtResp = await this.request.post(this.urls.buildJwtUrl(env), {
        data: jwtJson,
        headers: createBasicContentHeader()
      });
      const jwtBodyStr = (await jwtResp.body()).toString();

      const mfaResp = await this.request.get(this.urls.buildMfaUrl(env), {
        headers: createBearerHeader(jwtBodyStr)
      });
      const mfaBodyStr = (await mfaResp.body()).toString();
      
      await this.mfaPage.codeTextbox.fill(JSON.parse(mfaBodyStr).code);
      await this.mfaPage.verifyButton.click();
    }
  }

}