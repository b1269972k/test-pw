import { test, expect } from '@playwright/test';
import env from "../src/environments";
import { ManagerPortalLoginPage } from '../src/pages/manager-portal-login-page';
import { Dashboard360TogglePage } from '../src/pages/360-dashboard-toggle-page';

import GetAutomationUser from './data';
import { time } from 'console';

test('login with invalid credentials shows error', async ({ page, request }) => {
  const loginPage = new ManagerPortalLoginPage(page, request);
  const dashboard360TogglePage = new Dashboard360TogglePage(page);
  await loginPage.goto();
  await loginPage.login(GetAutomationUser(env).username, GetAutomationUser(env).password);
  await dashboard360TogglePage.Enable360(true);
  await page.waitForTimeout(10000);
});