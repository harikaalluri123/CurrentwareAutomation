
import { devices, expect, test } from "@playwright/test";
import { CovidPage } from "@pages/covidPage";
import { acceptCookiesIfShown, dismissExperienceDialog } from "@utils/common";
import {
  requireLambdaCredentials,
  trackLambdaTestStatus,
} from "@utils/lambdaTest";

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

test.describe("CVS COVID - sticky schedule CTA", () => {
  test(
    "Schedule your vaccine sticky button on mobile",
    { tag: ["@530", "@covid", "@mobile"] },
    async ({ page }) => {
      const covidPage = new CovidPage(page);

      // Open COVID vaccine landing page
      await covidPage.open();

      // Handle cookies and experience dialog
      await acceptCookiesIfShown(page);
      await dismissExperienceDialog(page);

      // Validate normal Schedule CTA
      await expect(covidPage.scheduleCta).toBeVisible();
      await expect(covidPage.scheduleCta).toContainText(
        "Schedule vaccinations"
      );
      await expect(covidPage.scheduleCta).toHaveAttribute(
        "href",
        covidPage.scheduleHref
      );

      // Scroll until sticky CTA appears
      await covidPage.scrollToStickyCta();
      await dismissExperienceDialog(page, 3000);

      // Validate sticky Schedule CTA
      await expect(covidPage.stickyCta).toBeVisible();
      await expect(covidPage.stickyCta).toContainText(
        "Schedule your vaccinations"
      );
      await expect(covidPage.stickyCta).toHaveAttribute(
        "href",
        covidPage.stickyHref
      );

      // Click sticky CTA
      await dismissExperienceDialog(page, 3000);
      await covidPage.stickyCta.click();
      await expect(page).toHaveURL(covidPage.stickyHref);
    }
  );
});
