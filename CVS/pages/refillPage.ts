import { Locator, Page } from "@playwright/test";
import { dismissExperienceDialog } from "@utils/common";

export class RefillPage {
  readonly signInCta: Locator;
  readonly stickyCta: Locator;
  readonly url = "https://www.cvs.com/content/refill";
  readonly signInHref =
    "/account/login?returnUrl=/pharmacy/v2&icid=refill-hero-signin";
  readonly stickyHref =
    "https://www.cvs.com/account/login?returnUrl=/pharmacy/v2&icid=refill-hero-signin-sticky";
  readonly stickyLandingUrl =
    "https://www.cvs.com/account-login/look-up?returnUrl=%2Fpharmacy%2Fv2&icid=refill-hero-signin-sticky";

  constructor(private page: Page) {
    this.signInCta = page.locator(
      'a[href*="icid=refill-hero-signin"]:not([href*="sticky"])'
    );
    this.stickyCta = page.locator("#sticky-button-398");
  }

  async open() {
    await this.page.goto(this.url, { waitUntil: "domcontentloaded" });
  }

  async scrollToStickyCta() {
    await dismissExperienceDialog(this.page);
    await this.signInCta.scrollIntoViewIfNeeded();

    for (let attempt = 0; attempt < 20; attempt++) {
      if (await this.stickyCta.isVisible()) break;
      await this.page.evaluate((step) => window.scrollBy(0, step), 350);
      await dismissExperienceDialog(this.page, 1000);
    }
  }
}
