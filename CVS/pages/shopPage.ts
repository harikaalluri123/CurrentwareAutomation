import { Locator, Page } from "@playwright/test";
import {
  CVS_HOME_URL,
  CVS_PREVIEW_URL,
  CVS_SEARCH_URL_PATTERN,
  CVS_SHOP,
} from "@utils/env";

export type ActualNavTile = {
  navTitle: string;
  link: string;
  imageUrl: string;
};

export class CvsShopPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly submitSearch: Locator;
  readonly cookieAccept: Locator;
  readonly cookieClose: Locator;
  readonly cookieCloseButton: Locator;
  readonly cookieCloseLink: Locator;
  readonly cookieCloseText: Locator;
  readonly navHeading: Locator;
  readonly navTiles: Locator;
  readonly navTileTitles: Locator;
  readonly navTileImages: Locator;
  readonly pageBody: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByRole("combobox", {
      name: "Search CVS or ask a question",
    });
    this.submitSearch = page.getByRole("button", { name: "Submit Search" });
    this.cookieAccept = page.locator("#onetrust-accept-btn-handler");
    this.cookieClose = page.locator("#onetrust-close-btn-handler");
    this.cookieCloseButton = page.getByRole("button", { name: /^Close$/i }).first();
    this.cookieCloseLink = page.getByRole("link", { name: /^Close$/i }).first();
    this.cookieCloseText = page.getByText(/^Close$/i).first();
    this.navHeading = page.getByText("Quickly find what you need", {
      exact: true,
    });
    this.navTiles = page.locator(
      ".bnts-carousel-container a.bnts-carousel-card-link"
    );
    this.navTileTitles = this.navTiles.locator(".bnts-title p");
    this.navTileImages = this.navTiles.locator("img");
    this.pageBody = page.locator("body");
  }

  async openShopPage(): Promise<void> {
    await this.gotoWithRetry(CVS_SHOP, 5);
    await this.dismissCookies();
    await this.searchInput.waitFor({ state: "visible", timeout: 20000 });
    await this.page.waitForTimeout(2000);
  }


  async gotoWithRetry(url: string, attempts = 5): Promise<void> {
    let lastError: unknown;

    for (let i = 1; i <= attempts; i++) {
      try {
        console.log(`Open attempt ${i}/${attempts}: ${url}`);
        await this.page.goto(url, {
          waitUntil: "domcontentloaded",
          timeout: 60000,
        });
        // Give Akamai challenge a moment if present.
        await this.page.waitForTimeout(1500);

        const title = await this.page.title();
        const bodyText = await this.pageBody.innerText().catch(() => "");
        if (/access denied/i.test(title) || /access denied/i.test(bodyText)) {
          throw new Error("Access Denied");
        }
        return;
      } catch (error) {
        lastError = error;
        console.log(
          `Open attempt ${i}/${attempts} failed: ${
            error instanceof Error ? error.message : String(error)
          }`
        );
        if (i < attempts) {
          // Longer backoff — rapid retries make Akamai block harder.
          const waitMs = 5000 * i;
          console.log(`Waiting ${waitMs / 1000}s before retry...`);
          await this.page.waitForTimeout(waitMs);
        }
      }
    }

    throw new Error(
      `CVS page failed after ${attempts} attempts. Last error: ${
        lastError instanceof Error ? lastError.message : String(lastError)
      }. Tip: run headed Chrome/Edge, close other automated sessions, wait 1–2 min, retry.`
    );
  }

  async dismissCookies(): Promise<void> {
    const candidates = [
      this.cookieAccept,
      this.cookieClose,
      this.cookieCloseButton,
      this.cookieCloseLink,
      this.cookieCloseText,
    ];
    for (const button of candidates) {
      try {
        if (await button.isVisible({ timeout: 2000 })) {
          await button.click();
          await this.page.waitForTimeout(500);
          break;
        }
      } catch {
        // Try the next cookie-banner control.
      }
    }
  }

  async search(term: string): Promise<void> {
    await this.searchInput.click();
    await this.searchInput.fill(term);
    await this.submitSearch.click();
    await this.page.waitForURL(
      (url) =>
        (url.searchParams.get("searchTerm") || "").toLowerCase() ===
        term.toLowerCase(),
      { timeout: 30000 }
    );
    await this.page.waitForLoadState("domcontentloaded");
    await this.dismissCookies();
    await this.navHeading.waitFor({ state: "visible", timeout: 30000 });
    await this.navTiles.first().waitFor({ state: "visible", timeout: 20000 });
  }

  async recoverToSearch(): Promise<void> {
    try {
      if (await this.searchInput.isVisible({ timeout: 3000 })) {
        return;
      }
    } catch {
      // Search box not on this page — reopen shop.
    }
    await this.gotoWithRetry(CVS_SHOP, 3);
    await this.dismissCookies();
    await this.searchInput.waitFor({ state: "visible", timeout: 20000 });
  }

  async getActualTiles(): Promise<ActualNavTile[]> {
    await this.navTiles.first().waitFor({ state: "visible" });
    const count = await this.navTiles.count();
    const tiles: ActualNavTile[] = [];

    for (let i = 0; i < count; i++) {
      const image = this.navTileImages.nth(i);
      const navTitle = (await this.navTileTitles.nth(i).textContent()) || "";
      const link = (await this.navTiles.nth(i).getAttribute("href")) || "";
      const imageUrl =
        (await image.getAttribute("src")) ||
        (await image.getAttribute("data-src")) ||
        "";
      tiles.push({ navTitle, link, imageUrl });
    }

    return tiles;
  }

  icidFromLink(url: string): string {
    try {
      return new URL(url, CVS_HOME_URL).searchParams.get("icid") || "";
    } catch {
      return "";
    }
  }

  expectedIcid(term: string, slot: number): string {
    return `searchdynamic-${term}-slot${slot}`;
  }

  expectedTileLink(excelLink: string, term: string, slot: number): string {
    return this.linkWithIcid(excelLink, this.expectedIcid(term, slot));
  }

  actualTileLink(href: string): string {
    const icid = this.icidFromLink(href);
    return icid ? this.linkWithIcid(href, icid) : this.stripIcidParam(href);
  }

  private stripIcidParam(url: string): string {
    const trimmed = url.trim();
    const hashIndex = trimmed.indexOf("#");
    const withoutHash = hashIndex === -1 ? trimmed : trimmed.slice(0, hashIndex);
    const queryIndex = withoutHash.indexOf("?");
    if (queryIndex === -1) {
      return withoutHash;
    }
    const pathOnly = withoutHash.slice(0, queryIndex);
    const query = withoutHash
      .slice(queryIndex + 1)
      .split("&")
      .filter((param) => param && !param.toLowerCase().startsWith("icid="))
      .join("&");
    return query ? `${pathOnly}?${query}` : pathOnly;
  }

  private linkWithIcid(url: string, icid: string): string {
    const base = this.stripIcidParam(url);
    const separator = base.includes("?") ? "&" : "?";
    return `${base}${separator}icid=${icid}`;
  }
}
