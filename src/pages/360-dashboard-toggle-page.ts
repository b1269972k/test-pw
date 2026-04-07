import { Page, expect } from '@playwright/test';

export class Dashboard360TogglePage {
  readonly page: Page;
  readonly workflowsNav;
  readonly cemOrchestrationNav;
  readonly workflowsListNav;
  readonly toggle360;

  constructor(page: Page) {
    this.page = page;
    this.workflowsNav = page.locator("xpath=//div[@data-testid='work_flow']");
    this.cemOrchestrationNav = page.locator("xpath=//div[@data-testid='cemOrchestration']");
    this.workflowsListNav = page.locator("xpath=//div[@data-testid='cemOrchestration_list']");
    this.toggle360 = page.locator("xpath=.//*[contains(@data-testid, 'able_org_EB360_switch')]");
  }

  async Enable360(enable: boolean): Promise<void> {
    let toggleAttribute = await this.toggle360.getAttribute("data-testid");
    let stringToCheck = "false";
    // If we are trying to turn on the toggle
    if (enable) {
      // Need to check if the toggle is already on, if so don't do anything
      // only turn on the toggle if the toggle is off
      if (toggleAttribute && toggleAttribute.includes("disable")) {
        stringToCheck = "enable";
        await this.toggle360.click();
      }
    // else we are trying to turn off the toggle
    } else {
      // check if toggle is off, if so don't do anything
      // only turn off if the toggle is on
      if (toggleAttribute && toggleAttribute.includes("enable")) {
        stringToCheck = "disable";
        await this.toggle360.click();
      }
    }

    if (stringToCheck != "false") {
      // Wait for the toggle's data-testid attribute to include the expected string
      await expect(this.toggle360).toHaveAttribute("data-testid", new RegExp(stringToCheck), { timeout: 10000 });
    }
  }
}