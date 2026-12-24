import { expect, test } from "@playwright/test";
import { CvsShopPage } from "@pages/shopPage";
import { defaultExcelPath, readSearchNavData } from "@utils/excelUtils";

const excelPath = defaultExcelPath();
const searchTerms = readSearchNavData(excelPath);

test.describe("CVS Search - Excel nav tiles", () => {
  let shopPage: CvsShopPage;

  test.beforeEach(async ({ page }) => {
    shopPage = new CvsShopPage(page);
    await shopPage.openShopPage();
  });

  test.skip("Search and validate nav tiles", { tag: ["@1137", "@dynamicSearch"] }, async () => {
    for (const data of searchTerms) {
        await test.step(`Search "${data.term}"`, async () => {
          try {
            await shopPage.search(data.term);

            const actualTiles = await shopPage.getActualTiles();

            for (let i = 0; i < data.tiles.length; i++) {
              const slot = i + 1;
              const exp = data.tiles[i];
              const act = actualTiles[i];

              expect
                .soft(
                  act?.navTitle,
                  `${data.term} slot ${slot} navtile`
                )
                .toBe(exp.navTitle);

              const expectedLink = shopPage.expectedTileLink(
                exp.link,
                data.term,
                slot
              );
              const actualLink = shopPage.actualTileLink(act?.link || "");
              expect
                .soft(
                  actualLink.toLowerCase(),
                  `${data.term} slot ${slot} link`
                )
                .toBe(expectedLink.toLowerCase());

              expect
                .soft(
                  act?.imageUrl,
                  `${data.term} slot ${slot} image`
                )
                .toBe(exp.imageUrl);
            }
          } catch (error) {
            const message =
              error instanceof Error ? error.message : String(error);
            console.log(
              `"${data.term}" failed, continuing to next term: ${message}`
            );
            expect.soft(false, `"${data.term}" failed: ${message}`).toBe(true);
            await shopPage.recoverToSearch();
          }
        });
      }
    }
  );
});
