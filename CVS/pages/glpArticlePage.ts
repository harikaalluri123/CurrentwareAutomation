import { Locator, Page } from "@playwright/test";
import { dismissExperienceDialog } from "@utils/common";

export const GLP_STICKY_HREF =
  "https://www.cvs.com/content/weight-loss?icid=wz-glp1-wl_genpop-what-is-glp-1-sticky";

export class GlpArticlePage {
  readonly medicationLine: Locator;
  readonly stickyCta: Locator;

  constructor(
    private page: Page,
    readonly url: string
  ) {
    this.medicationLine = page
      .getByText(/what are glp-1 medications\?/i)
      .last();
    this.stickyCta = page.locator(
      'a[href*="icid=wz-glp1-wl_genpop-what-is-glp-1-sticky"]'
    );
  }

  async open() {
    await this.page.goto(this.url, { waitUntil: "domcontentloaded" });
    await this.page.evaluate(() => window.scrollTo(0, 0));
  }

  async stickyIsOnScreen() {
    const box = await this.stickyCta.boundingBox({ timeout: 500 }).catch(() => null);
    const viewport = this.page.viewportSize();
    if (!box || !viewport || box.width === 0 || box.height === 0) return false;
    return box.y < viewport.height && box.y + box.height > 0;
  }

  async scrollLineIntoView() {
    await dismissExperienceDialog(this.page, 5000);
    await this.medicationLine.scrollIntoViewIfNeeded();
    await this.medicationLine.evaluate((el) =>
      el.scrollIntoView({ block: "center", inline: "nearest" })
    );
  }

  async scrollPastMedicationLine() {
    await dismissExperienceDialog(this.page, 2000);
    await this.medicationLine.evaluate((el) => {
      const rect = el.getBoundingClientRect();
      window.scrollBy(0, rect.bottom + 8);
    });

    for (let attempt = 0; attempt < 6; attempt++) {
      if (await this.stickyIsOnScreen()) return;
      await this.page.waitForTimeout(400);
    }
  }
}
