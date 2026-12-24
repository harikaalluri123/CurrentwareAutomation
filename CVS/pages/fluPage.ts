import { Locator, Page } from "@playwright/test";
import { dismissExperienceDialog } from "@utils/common";

export class FluPage {
  readonly scheduleCta: Locator;
  readonly stickyCta: Locator;
  readonly url = "https://www.cvs.com/immunizations/flu";
  readonly scheduleHref =
    "https://www.cvs.com/scheduling/patient-lookup?lob=rximz&flow=vaccine&icid=flu-lp-zone1-schedule";
  readonly stickyHref =
    "https://www.cvs.com/scheduling/patient-lookup?lob=rximz&flow=vaccine&icid=flu-lp-zone1-schedule-sticky";

  constructor(private page: Page) {
    this.scheduleCta = page.locator(
      'a[href*="icid=flu-lp-zone1-schedule"]:not([href*="sticky"])'
    );
    this.stickyCta = page.locator("#sticky-button-532");
  }

  async open() {
    await this.page.goto(this.url, { waitUntil: "domcontentloaded" });
  }

  async scrollToStickyCta() {
    await dismissExperienceDialog(this.page);
    await this.scheduleCta.scrollIntoViewIfNeeded();

    for (let attempt = 0; attempt < 20; attempt++) {
      if (await this.stickyCta.isVisible()) break;
      await this.page.evaluate((step) => window.scrollBy(0, step), 350);
      await dismissExperienceDialog(this.page, 1000);
    }
  }
}
