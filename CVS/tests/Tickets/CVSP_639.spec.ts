import { devices, expect, test } from "@playwright/test";
import { OakStreetPage } from "@pages/oakStreetPage";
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

test.describe("CVS Oak Street Health - sticky find a clinic CTA", () => {
  test(
    "Find a clinic or doctor sticky button on mobile",
    { tag: ["@639", "@oakstreet", "@mobile"] },
    async ({ page }) => {
      const oakStreetPage = new OakStreetPage(page);

      await oakStreetPage.open();
      await acceptCookiesIfShown(page);
      await dismissExperienceDialog(page);

      await expect(oakStreetPage.findClinicCta).toBeVisible();
      await expect(oakStreetPage.findClinicCta).toContainText(
        /find a clinic or doctor near you/i
      );
      await expect(oakStreetPage.findClinicCta).toHaveAttribute(
        "href",
        oakStreetPage.findClinicHref
      );

      await oakStreetPage.scrollToStickyCta();
      await dismissExperienceDialog(page, 3000);

      await expect(oakStreetPage.stickyCta).toBeVisible();
      await expect(oakStreetPage.stickyCta).toContainText(
        /find a clinic or doctor near you/i
      );
      await expect(oakStreetPage.stickyCta).toHaveAttribute(
        "href",
        oakStreetPage.stickyHref
      );

      await dismissExperienceDialog(page, 3000);
      await oakStreetPage.stickyCta.click();
      await expect(page).toHaveURL(oakStreetPage.stickyHref);
    }
  );
});
