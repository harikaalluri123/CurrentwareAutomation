import { Locator, Page } from "@playwright/test";
import { dismissExperienceDialog } from "@utils/common";

export class ImmunizationsPage {
  readonly scheduleCta: Locator;
  readonly stickyCta: Locator;
  readonly url = "https://www.cvs.com/immunizations/get-vaccinated";
  readonly scheduleHref =
    "https://www.cvs.com/scheduling/patient-look-up?lob=rximz&flow=vaccine&icid=immunizations-lp-zone1-schedule";
  readonly stickyHref =
    "https://www.cvs.com/scheduling/patient-lookup?lob=rximz&flow=vaccine&icid=immunizations-lp-hero-schedule-sticky";

  constructor(private page: Page) {
    this.scheduleCta = page.locator(
      'a[href*="icid=immunizations-lp-zone1-schedule"]'
    );
    this.stickyCta = page.locator("#sticky-button-531");
  }

  async open() {
    await this.page.goto(this.url, { waitUntil: "domcontentloaded" });
  }

  async scrollToStickyCta() {
    await dismissExperienceDialog(this.page);

    for (let attempt = 0; attempt < 12; attempt++) {
      if (await this.stickyCta.isVisible()) break;
      await this.page.evaluate(() => window.scrollBy(0, 400));
      await dismissExperienceDialog(this.page, 1000);
    }

    await dismissExperienceDialog(this.page, 2000);
  }
}
