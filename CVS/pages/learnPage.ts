import { expect, test, Locator, Page } from "@playwright/test";
import {
  CVS_HOME_URL,
  CVS_LEARN_CHILDRENS_HEALTH_URL,
  CVS_LEARN_COUGH_COLD_FLU_URL,
  CVS_LEARN_HEALTH_URL,
  CVS_LEARN_URL,
  CVS_LEARN_WEIGHT_MGMT_URL,
} from "@utils/env";

export type LearnCard = {
  title: string;
  href: string;
  icid: string;
};

export type HealthHubSection = {
  heading: string;
  viewAll: string;
  listingUrl: string;
  icidPrefix: string;
  listingSlotStart: number;
  icids: string[];
};

export class LearnPage {
  readonly page: Page;
  readonly cookieAccept: Locator;
  readonly cookieClose: Locator;
  readonly cookieCloseButton: Locator;
  readonly cookieCloseLink: Locator;
  readonly cookieCloseText: Locator;
  readonly cards: Locator;
  readonly pageBody: Locator;
  readonly paginationNav: Locator;
  readonly healthHubSections: HealthHubSection[];

  constructor(page: Page) {
    this.page = page;
    this.cookieAccept = page.locator("#onetrust-accept-btn-handler");
    this.cookieClose = page.locator("#onetrust-close-btn-handler");
    this.cookieCloseButton = page.getByRole("button", { name: /^Close$/i }).first();
    this.cookieCloseLink = page.getByRole("link", { name: /^Close$/i }).first();
    this.cookieCloseText = page.getByText(/^Close$/i).first();
    this.cards = page.locator("li.card-block");
    this.pageBody = page.locator("body");
    this.paginationNav = page.locator('nav[aria-label="Pagination"]');
    this.healthHubSections = [
      {
        heading: "Prepare for cold and flu season before it hits",
        viewAll: "View all cold, cough & flu topics",
        listingUrl: CVS_LEARN_COUGH_COLD_FLU_URL,
        icidPrefix: "learn-cough-cold-flu-article-slot-",
        listingSlotStart: 0,
        icids: this.slotIcids("learn-cough-cold-flu-article-slot-", 0, 5),
      },
      {
        heading: "See what's new in weight management",
        viewAll: "View all weight management topics",
        listingUrl: CVS_LEARN_WEIGHT_MGMT_URL,
        icidPrefix: "learn-weight-management-article-slot-",
        listingSlotStart: 0,
        icids: this.slotIcids("learn-weight-management-article-slot-", 6, 11),
      },
      {
        heading: "Learn more about children's health and development",
        viewAll: "View all children's health topics",
        listingUrl: CVS_LEARN_CHILDRENS_HEALTH_URL,
        icidPrefix: "learn-childrens-health-article-slot-",
        listingSlotStart: 0,
        icids: this.slotIcids("learn-childrens-health-article-slot-", 12, 17),
      },
    ];
  }

  async openLearnHome(): Promise<void> {
    await this.openUrl(CVS_LEARN_URL);
  }

  async openUrl(url: string, waitForCards = true): Promise<void> {
    await this.gotoWithRetry(this.stripHash(url), 5);
    await this.dismissCookies();
    if (waitForCards) {
      await this.cards.first().waitFor({ state: "visible", timeout: 30000 });
    }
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
          const waitMs = 5000 * i;
          console.log(`Waiting ${waitMs / 1000}s before retry...`);
          await this.page.waitForTimeout(waitMs);
        }
      }
    }

    throw new Error(
      `CVS page failed after ${attempts} attempts. Last error: ${
        lastError instanceof Error ? lastError.message : String(lastError)
      }`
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

  cardsForHeading(heading: string): Locator {
    return this.page
      .locator("h2")
      .filter({ hasText: this.flexibleText(heading) })
      .locator(
        'xpath=./following::ul[contains(@class,"card")][1]//li[contains(@class,"card-block")]'
      );
  }

  async getCards(heading?: string): Promise<LearnCard[]> {
    const list = heading ? this.cardsForHeading(heading) : this.cards;
    await list.first().waitFor({ state: "visible", timeout: 30000 });
    const count = await list.count();
    const cards: LearnCard[] = [];

    for (let i = 0; i < count; i++) {
      const link = list.nth(i).locator("h3.card-headline a");
      const title = ((await link.textContent()) || "").trim();
      const href = (await link.getAttribute("href")) || "";
      cards.push({ title, href, icid: this.icidOf(href) });
    }

    return cards;
  }

  async clickCard(title: string): Promise<void> {
    const card = this.page
      .locator("li.card-block")
      .filter({ hasText: title })
      .first();
    const listingPath = this.pathOf(this.page.url());
    await card.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(300);

    const image = card.locator(".card-img");
    if (await image.isVisible().catch(() => false)) {
      await image.click({ force: true });
    } else {
      await card.click({ force: true });
    }

    await this.page.waitForURL(
      (url) => this.pathOf(url.toString()) !== listingPath,
      { timeout: 20000 }
    );
    await this.page.waitForLoadState("domcontentloaded");
    await this.dismissCookies();
  }

  async clickNamedLink(name: string): Promise<void> {
    const link = this.page
      .locator("a")
      .filter({ hasText: this.flexibleText(name) })
      .first();

    const fromPath = this.pathOf(this.page.url());

    if (await link.isVisible({ timeout: 5000 }).catch(() => false)) {
      await link.scrollIntoViewIfNeeded();
      await link.click();
    } else {
      const found = await this.page.evaluate((nameText) => {
        const norm = (value: string) =>
          value.replace(/['’]/g, "'").replace(/\s+/g, " ").trim().toLowerCase();
        const target = norm(nameText);
        const match = [...document.querySelectorAll("a")].find((anchor) =>
          norm(anchor.textContent || "").includes(target)
        ) as HTMLAnchorElement | undefined;
        if (!match) {
          return false;
        }
        match.scrollIntoView({ block: "center" });
        match.click();
        return true;
      }, name);

      if (!found) {
        throw new Error(`Link not found: ${name}`);
      }
    }

    await this.page.waitForURL(
      (url) => this.pathOf(url.toString()) !== fromPath,
      { timeout: 30000 }
    );
    await this.page.waitForLoadState("domcontentloaded");
    await this.page.waitForTimeout(800);
    await this.dismissCookies();
  }

  async clickReadAllHealthTopics(): Promise<void> {
    await this.clickLinkAndCheckUrl(
      "Read all health topics",
      CVS_LEARN_HEALTH_URL
    );
  }

  async clickLinkAndCheckUrl(
    linkName: string,
    expectedUrl: string
  ): Promise<void> {
    await this.clickNamedLink(linkName);
    expect
      .soft(
        this.pathOf(this.page.url()),
        `"${linkName}" should open ${this.pathOf(expectedUrl)}`
      )
      .toBe(this.pathOf(expectedUrl));

    const expectedIcid = this.icidOf(expectedUrl);
    if (expectedIcid) {
      expect
        .soft(this.icidOf(this.page.url()), `"${linkName}" icid`)
        .toBe(expectedIcid);
    }

    try {
      await this.cards.first().waitFor({ state: "visible", timeout: 30000 });
    } catch {
      throw new Error(
        `After clicking "${linkName}", no article cards appeared on ${this.page.url()}`
      );
    }
  }

  async checkSectionCards(
    heading: string,
    expectedCount: number,
    expectedIcids?: string[]
  ): Promise<void> {
    const returnUrl = this.page.url();
    const cards = await this.getCards(heading);

    expect
      .soft(cards.length, `"${heading}" should show ${expectedCount} cards`)
      .toBe(expectedCount);

    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      const expectedIcid = expectedIcids?.[i];
      if (expectedIcid) {
        expect
          .soft(card.icid, `"${heading}" card ${i} icid`)
          .toBe(expectedIcid);
      }
      await this.checkOneCard(card, returnUrl, 1, expectedIcid);
    }
  }

  async checkAllPaginatedCards(
    icidPrefix?: string,
    slotStart = 0
  ): Promise<void> {
    const listingUrl = this.page.url();
    const pages = await this.getPaginationPages();
    let slot = slotStart;

    for (const pageNum of pages) {
      await test.step(`Listing page ${pageNum} of ${pages[pages.length - 1]}`, async () => {
        await this.goToResultsPage(pageNum);
        const cards = await this.getCards();
        expect
          .soft(cards.length, `Page ${pageNum} should have article cards`)
          .toBeGreaterThan(0);

        for (const card of cards) {
          const expectedIcid = icidPrefix
            ? `${icidPrefix}${slot}`
            : undefined;
          if (expectedIcid) {
            expect
              .soft(
                card.icid,
                `Page ${pageNum} "${card.title}" icid`
              )
              .toBe(expectedIcid);
          }
          await this.checkOneCard(card, listingUrl, pageNum, expectedIcid);
          slot += 1;
        }
      });
    }
  }

  async getPaginationPages(): Promise<number[]> {
    if (!(await this.paginationNav.isVisible().catch(() => false))) {
      return [1];
    }

    const pageNumbers = await this.page
      .locator("button.pagination[data-name]")
      .evaluateAll((buttons) =>
        [
          ...new Set(
            buttons
              .map((button) => Number(button.getAttribute("data-name")))
              .filter((value) => Number.isFinite(value) && value > 0)
          ),
        ].sort((a, b) => a - b)
      );

    return pageNumbers.length ? pageNumbers : [1];
  }

  async currentPaginationPage(): Promise<number> {
    const current = this.page.locator(
      'button.pagination[aria-current="true"]'
    );
    if (await current.isVisible().catch(() => false)) {
      const name = await current.getAttribute("data-name");
      const pageNum = Number(name);
      if (Number.isFinite(pageNum) && pageNum > 0) {
        return pageNum;
      }
    }
    return 1;
  }

  async goToResultsPage(pageNum: number): Promise<void> {
    if ((await this.currentPaginationPage()) === pageNum) {
      return;
    }

    const button = this.page
      .locator(`button.pagination[data-name="${pageNum}"]`)
      .first();
    await button.scrollIntoViewIfNeeded();
    await button.click();
    await this.paginationNav
      .locator(".numberPages")
      .filter({ hasText: new RegExp(`Page\\s+${pageNum}\\s+of`, "i") })
      .waitFor({ state: "visible", timeout: 15000 });
    await this.cards.first().waitFor({ state: "visible", timeout: 15000 });
    await this.page.waitForTimeout(500);
  }

  pathOf(url: string): string {
    try {
      return new URL(url, CVS_HOME_URL).pathname.replace(/\/$/, "");
    } catch {
      return url;
    }
  }

  icidOf(url: string): string {
    try {
      return new URL(url, CVS_HOME_URL).searchParams.get("icid") || "";
    } catch {
      return "";
    }
  }

  private async checkOneCard(
    card: LearnCard,
    returnUrl: string,
    listingPage = 1,
    expectedIcid?: string
  ): Promise<void> {
    await test.step(`Card "${card.title}"`, async () => {
      expect.soft(card.title, "card title").not.toBe("");
      expect.soft(card.href, `"${card.title}" href`).not.toBe("");

      try {
        await this.clickCard(card.title);
        expect
          .soft(
            this.pathOf(this.page.url()),
            `"${card.title}" should open its article`
          )
          .toBe(this.pathOf(card.href));

        if (expectedIcid) {
          expect
            .soft(
              this.icidOf(this.page.url()),
              `"${card.title}" article icid`
            )
            .toBe(expectedIcid);
        }
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        expect.soft(false, `"${card.title}" failed: ${message}`).toBe(true);
      }

      await this.openUrl(returnUrl);
      if (listingPage > 1) {
        await this.goToResultsPage(listingPage);
      }
    });
  }

  private slotIcids(prefix: string, from: number, to: number): string[] {
    const icids: string[] = [];
    for (let slot = from; slot <= to; slot++) {
      icids.push(`${prefix}${slot}`);
    }
    return icids;
  }

  private stripHash(url: string): string {
    const hashIndex = url.indexOf("#");
    return hashIndex === -1 ? url : url.slice(0, hashIndex);
  }

  private flexibleText(value: string): RegExp {
    const escaped = value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const withApostrophes = escaped.replace(/['’]/g, "['’]");
    return new RegExp(withApostrophes, "i");
  }
}
