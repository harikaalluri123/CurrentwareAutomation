import { devices, expect, test } from "@playwright/test";
import { RefillPage } from "@pages/refillPage";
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

test.describe("CVS Refill - sticky sign in CTA", () => {
  test(
    "Sign in to refill sticky button on mobile",
    { tag: ["@398", "@refill", "@mobile"] },
    async ({ page }) => {
      const refillPage = new RefillPage(page);

      await refillPage.open();
      await acceptCookiesIfShown(page);
      await dismissExperienceDialog(page);

      await expect(refillPage.signInCta).toBeVisible();
      await expect(refillPage.signInCta).toContainText(/sign in to refill/i);
      await expect(refillPage.signInCta).toHaveAttribute(
        "href",
        refillPage.signInHref
      );

      await refillPage.scrollToStickyCta();

      await expect(refillPage.stickyCta).toBeVisible();
      await expect(refillPage.stickyCta).toContainText(/sign in to refill/i);
      await expect(refillPage.stickyCta).toHaveAttribute(
        "href",
        refillPage.stickyHref
      );

      await refillPage.stickyCta.click();
      await expect(page).toHaveURL(refillPage.stickyLandingUrl);
    }
  );
});
