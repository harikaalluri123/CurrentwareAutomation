import { Locator, Page } from "@playwright/test";
import { dismissExperienceDialog } from "@utils/common";

export class WeightLossProgramPage {
  readonly stickyCta: Locator;
  readonly stickyCopy: Locator;
  readonly url =
    "https://www.cvs.com/minuteclinic/services/weight-loss-program";
  readonly stickyHref =
    "https://www.cvs.com/scheduling/location-entry?lob=mc&flow=core&rfvMappingId=252&rfvId=600000037&entryFlow=mcService&icid=mcwlp-sticky-schedcp";

  constructor(private page: Page) {
    this.stickyCta = page.locator("a.stickyButton1119");
    this.stickyCopy = page.locator(".stickyButtonPara1119");
  }

  async open() {
    await this.page.goto(this.url, { waitUntil: "domcontentloaded" });
  }

  async scrollToStickyCta() {
    await dismissExperienceDialog(this.page);
    await this.page
      .locator(".stickyButtonContainer1119")
      .waitFor({ state: "attached" });

    const viewport = this.page.viewportSize();
    if (viewport) {
      await this.page.mouse.move(viewport.width / 2, viewport.height / 2);
    }

    for (let attempt = 0; attempt < 10; attempt++) {
      if (await this.stickyButtonIsOnScreen()) {
        await this.page.waitForTimeout(1500);
        return;
      }

      const before = await this.page.evaluate(() => window.scrollY);
      await this.page.mouse.wheel(0, 220);
      await this.page.waitForTimeout(350);
      const after = await this.page.evaluate(() => window.scrollY);
      if (after <= before) {
        await this.page.evaluate(() =>
          window.scrollBy({ top: 220, behavior: "smooth" })
        );
        await this.page.waitForTimeout(400);
      }
    }

    throw new Error(
      "Start today sticky button is not visible on screen. Not clicking."
    );
  }

  async clickStickyCta() {
    if (!(await this.stickyButtonIsOnScreen())) {
      throw new Error(
        "Start today sticky button is not visible on screen. Not clicking."
      );
    }
    await this.stickyCta.click();
  }

  private async stickyButtonIsOnScreen() {
    return this.stickyCta.evaluate((el) => {
      const style = getComputedStyle(el);
      const box = el.getBoundingClientRect();
      if (
        style.display === "none" ||
        style.visibility === "hidden" ||
        Number(style.opacity) === 0 ||
        box.width < 10 ||
        box.height < 10 ||
        box.top < 0 ||
        box.left < 0 ||
        box.bottom > window.innerHeight + 1 ||
        box.right > window.innerWidth + 1
      ) {
        return false;
      }

      const top = document.elementFromPoint(
        box.left + box.width / 2,
        box.top + box.height / 2
      );
      return top === el || el.contains(top);
    });
  }
}
