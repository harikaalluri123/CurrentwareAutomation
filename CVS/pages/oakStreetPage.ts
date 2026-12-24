import { Locator, Page } from "@playwright/test";
import { dismissExperienceDialog } from "@utils/common";

export class OakStreetPage {
  readonly findClinicCta: Locator;
  readonly stickyCta: Locator;
  readonly url = "https://www.cvs.com/content/oak-street-health";
  readonly findClinicHref =
    "https://www.oakstreethealth.com/osh-cvs-near-me?osh_initial_site=cvs&utm_campaign=7018V000001e6HzQAI&utm_medium=Enterprise-Programs&utm_source=Enterprise-Programs&utm_vpf=cvs";
  readonly stickyHref =
    "https://www.oakstreethealth.com/osh-cvs-near-me?osh_initial_site=cvs&utm_campaign=7018V000001e6HzQAI&utm_medium=affiliates&utm_source=affiliates&utm_vpf=cvs";

  constructor(private page: Page) {
    this.findClinicCta = page
      .locator(
        'a[href*="osh-cvs-near-me"][href*="utm_medium=Enterprise-Programs"]'
      )
      .first();
    this.stickyCta = page.locator(
      'a[href*="osh-cvs-near-me"][href*="utm_medium=affiliates"]'
    );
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
