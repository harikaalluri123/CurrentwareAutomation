import { devices, expect, test } from "@playwright/test";
import { GLP_STICKY_HREF, GlpArticlePage } from "@pages/glpArticlePage";
import { acceptCookiesIfShown, dismissExperienceDialog } from "@utils/common";
import { requireLambdaCredentials, trackLambdaTestStatus } from "@utils/lambdaTest";

trackLambdaTestStatus(test);

const pixel = devices["Pixel 7"];

const articles = [
  {
    name: "what is GLP-1",
    url: "https://www.cvs.com/learn/health/weight-management/what-is-glp-1",
  },
  {
    name: "GLP-1 side effects",
    url: "https://www.cvs.com/learn/health/weight-management/glp-1-side-effects-and-management",
  },
  {
    name: "what to eat on GLP-1",
    url: "https://www.cvs.com/learn/health/weight-management/what-to-eat-on-GLP-1",
  },
  {
    name: "GLP-1 hair loss",
    url: "https://www.cvs.com/learn/health/weight-management/can-glp-1-cause-hair-loss",
  },
];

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

test.describe("CVS GLP-1 articles - sticky Get started today", () => {
  for (const article of articles) {
    test.skip(
      `${article.name}`,
      { tag: ["@1181", "@glp", "@m"] },
      async ({ page }) => {
        const articlePage = new GlpArticlePage(page, article.url);

        await articlePage.open();
        await acceptCookiesIfShown(page);
        await dismissExperienceDialog(page);

        expect(await articlePage.stickyIsOnScreen()).toBe(false);

        await articlePage.scrollLineIntoView();
        expect(await articlePage.stickyIsOnScreen()).toBe(false);

        await articlePage.scrollPastMedicationLine();

        await expect(articlePage.stickyCta).toBeVisible();
        await expect(articlePage.stickyCta).toContainText(/get started today/i);
        await expect(articlePage.stickyCta).toHaveAttribute(
          "href",
          GLP_STICKY_HREF
        );

        await articlePage.stickyCta.click();
        await expect(page).toHaveURL(GLP_STICKY_HREF);
      }
    );
  }
});
