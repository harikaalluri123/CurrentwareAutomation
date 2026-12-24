import { Locator, Page } from "@playwright/test";
import { dismissExperienceDialog } from "@utils/common";

export class TransferPage {
  readonly transferCta: Locator;
  readonly stickyCta: Locator;
  readonly url = "https://www.cvs.com/content/transfer";
  readonly transferHref =
    "/pharmacy/rx/guest/transfer?icid=transfer-hero-transferflow";
  readonly stickyHref =
    "https://www.cvs.com/pharmacy/rxtransfer/transferv2/contact-info?icid=transfer-hero-rxtransfer-sticky";
  readonly stickyLandingUrl = "https://www.cvs.com/pharmacy/rx/guest/transfer";

  constructor(private page: Page) {
    this.transferCta = page.locator(
      'a[href*="icid=transfer-hero-transferflow"]'
    );
    this.stickyCta = page.locator(
      'a[href*="icid=transfer-hero-rxtransfer-sticky"]'
    );
  }

  async open() {
    await this.page.goto(this.url, { waitUntil: "domcontentloaded" });
  }

  async scrollToStickyCta() {
    await dismissExperienceDialog(this.page);
    await this.transferCta.scrollIntoViewIfNeeded();

    for (let attempt = 0; attempt < 20; attempt++) {
      if (await this.stickyCta.isVisible()) break;
      await this.page.evaluate((step) => window.scrollBy(0, step), 350);
      await dismissExperienceDialog(this.page, 1000);
    }
  }
}
