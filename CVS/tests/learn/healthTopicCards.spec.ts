import { test } from "@playwright/test";
import { LearnPage } from "@pages/learnPage";

test.describe("CVS Learn - Health topic cards", () => {
  test("Health topic spotlights, Read all health, and View all listings", {
    tag: ["@cvs", "@learn", "@health"],
  }, async ({ page }) => {
    const learnPage = new LearnPage(page);

    await test.step("Open Wellness Zone home", async () => {
      await learnPage.openLearnHome();
    });

    await test.step("Health topic spotlights — check 6 cards", async () => {
      await learnPage.checkSectionCards("Health topic spotlights", 6);
    });

    await test.step('Click "Read all health topics"', async () => {
      await learnPage.clickReadAllHealthTopics();
    });

    const healthHubUrl = page.url();

    for (const section of learnPage.healthHubSections) {
      await test.step(section.viewAll, async () => {
        await learnPage.openUrl(healthHubUrl);
        await learnPage.checkSectionCards(section.heading, 6, section.icids);
        await learnPage.clickLinkAndCheckUrl(section.viewAll, section.listingUrl);
        await learnPage.checkAllPaginatedCards(
          section.icidPrefix,
          section.listingSlotStart
        );
      });
    }
  });
});
