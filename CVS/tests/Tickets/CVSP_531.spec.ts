import { devices, expect, test } from "@playwright/test";
import { ImmunizationsPage } from "@pages/immunizationsPage";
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

test.describe("CVS Immunizations - sticky schedule CTA", () => {
  test(
    "Schedule your vaccination sticky button on mobile",
    { tag: ["@531", "@immunizations","@mobile"] },
    async ({ page }) => {
      const immunizationsPage = new ImmunizationsPage(page);

      await immunizationsPage.open();
      await acceptCookiesIfShown(page);
      await dismissExperienceDialog(page);

      await expect(immunizationsPage.scheduleCta).toBeVisible();
      await expect(immunizationsPage.scheduleCta).toContainText(
        "Schedule vaccinations"
      );
      await expect(immunizationsPage.scheduleCta).toHaveAttribute(
        "href",
        /\/scheduling\/patient-look-up\?lob=rximz&flow=vaccine&icid=immunizations-lp-zone1-schedule$/
      );

      await immunizationsPage.scrollToStickyCta();
      await dismissExperienceDialog(page, 3000);

      await expect(immunizationsPage.stickyCta).toBeVisible();
      await expect(immunizationsPage.stickyCta).toContainText(
        "Schedule your vaccination"
      );
      await expect(immunizationsPage.stickyCta).toHaveAttribute(
        "href",
        /\/scheduling\/patient-lookup\?lob=rximz&flow=vaccine&icid=immunizations-lp-hero-schedule-sticky$/
      );

      await dismissExperienceDialog(page, 3000);
      await immunizationsPage.stickyCta.click();
      await expect(page).toHaveURL(immunizationsPage.stickyHref);
    }
  );
});
