import { devices, expect, test } from "@playwright/test";
import { FluPage } from "@pages/fluPage";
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

test.describe("CVS Flu - sticky schedule CTA", () => {
  test(
    "Schedule your flu shot sticky button on mobile",
    { tag: ["@532", "@flu", "@mobile"] },
    async ({ page }) => {
      const fluPage = new FluPage(page);

      await fluPage.open();
      await acceptCookiesIfShown(page);
      await dismissExperienceDialog(page);

      await expect(fluPage.scheduleCta).toBeVisible();
      await expect(fluPage.scheduleCta).toContainText("Schedule your flu shot");
      await expect(fluPage.scheduleCta).toHaveAttribute(
        "href",
        /\/scheduling\/patient-lookup\?lob=rximz&flow=vaccine&icid=flu-lp-zone1-schedule$/
      );

      await fluPage.scrollToStickyCta();

      await expect(fluPage.stickyCta).toBeVisible();
      await expect(fluPage.stickyCta).toContainText("Schedule your flu shot");
      await expect(fluPage.stickyCta).toHaveAttribute(
        "href",
        /\/scheduling\/patient-lookup\?lob=rximz&flow=vaccine&icid=flu-lp-zone1-schedule-sticky$/
      );

      await fluPage.stickyCta.click();
      await expect(page).toHaveURL(fluPage.stickyHref);
    }
  );
});
