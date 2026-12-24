import { expect, test } from "@playwright/test";
import { WeightLossProgramPage } from "@pages/weightLossProgramPage";
import {
  acceptCookiesIfShown,
  dismissExperienceDialog,
  fitWindowOnScreen,
} from "@utils/common";

test.use({
  viewport: { width: 1100, height: 460 },
});

test.describe("MinuteClinic Weight Loss Program - sticky Start today", () => {
  test(
    "Start today sticky button on desktop",
    { tag: ["@1119", "@minuteclinic", "@desktop"] },
    async ({ page }) => {
      await fitWindowOnScreen(page);
      const weightLossProgramPage = new WeightLossProgramPage(page);

      await weightLossProgramPage.open();
      await acceptCookiesIfShown(page);
      await dismissExperienceDialog(page);

      await weightLossProgramPage.scrollToStickyCta();
      await dismissExperienceDialog(page, 3000);

      await expect(weightLossProgramPage.stickyCta).toBeVisible();
      await expect(weightLossProgramPage.stickyCta).toBeInViewport({ ratio: 1 });
      await expect(weightLossProgramPage.stickyCta).toContainText("Start today");
      await expect(weightLossProgramPage.stickyCopy).toBeVisible();
      await expect(weightLossProgramPage.stickyCopy).toContainText(
        "Is GLP-1 right for you?"
      );
      await expect(weightLossProgramPage.stickyCopy).toContainText(
        "Start online for just $29."
      );
      await expect(weightLossProgramPage.stickyCta).toHaveAttribute(
        "href",
        weightLossProgramPage.stickyHref
      );

      await dismissExperienceDialog(page, 3000);
      await weightLossProgramPage.clickStickyCta();
      await expect(page).toHaveURL(weightLossProgramPage.stickyHref);
    }
  );
});
