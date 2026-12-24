import { devices, expect, test } from "@playwright/test";
import { TransferPage } from "@pages/transferPage";
import { acceptCookiesIfShown, dismissExperienceDialog } from "@utils/common";
import { requireLambdaCredentials, trackLambdaTestStatus } from "@utils/lambdaTest";

trackLambdaTestStatus(test);

const pixel = devices["Pixel 7"];

test.use({
  ...pixel,
  locale: "en-US",
  timezoneId: "America/New_York",
  geolocation: {
    latitude: 40.7128,
    longitude: -74.006,
  },
  permissions: ["geolocation"],
  extraHTTPHeaders: {
    "Accept-Language": "en-US,en;q=0.9",
  },
});

test.beforeAll(() => {
  requireLambdaCredentials();
});

test.describe("CVS Transfer - sticky transfer CTA", () => {
  test(
    "Transfer your prescription sticky button on mobile",
    { tag: ["@429", "@transfer","@mobile"] },
    async ({ page }) => {
      const transferPage = new TransferPage(page);

      await transferPage.open();
      await acceptCookiesIfShown(page);
      await dismissExperienceDialog(page);

      await expect(transferPage.transferCta).toBeVisible();
      await expect(transferPage.transferCta).toContainText(
        /transfer your prescription/i
      );
      await expect(transferPage.transferCta).toHaveAttribute(
        "href",
        transferPage.transferHref
      );

      await transferPage.scrollToStickyCta();

      await expect(transferPage.stickyCta).toBeVisible();
      await expect(transferPage.stickyCta).toContainText(
        /transfer your prescription/i
      );
      await expect(transferPage.stickyCta).toHaveAttribute(
        "href",
        transferPage.stickyHref
      );

      await transferPage.stickyCta.click();
      await expect(page).toHaveURL(transferPage.stickyLandingUrl);
    }
  );
});
