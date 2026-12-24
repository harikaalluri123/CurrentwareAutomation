import { Browser, BrowserContext, ConsoleMessage, Locator, Page } from "@playwright/test";

export const WEIGHT_LOSS_URL = "https://www.cvs.com/content/weight-loss?_a25plus";

const VARIATION_MINIMUM = 50;
const MAX_ATTEMPTS = 12;

export class WeightLossPage {
  constructor(private page: Page) {}

  async dismissPopups() {
    const accept = this.page.locator("#onetrust-accept-btn-handler");
    if (await accept.isVisible().catch(() => false)) {
      await accept.click();
    }

    const dialog = this.page.getByRole("dialog", {
      name: /improving your site experience/i,
    });
    const close = dialog
      .getByRole("button", { name: /^Close$/i })
      .or(this.page.locator("#onetrust-consent-sdk").getByRole("button", { name: /^Close$/i }));

    if (await close.first().isVisible().catch(() => false)) {
      await close.first().click();
      await dialog.waitFor({ state: "hidden", timeout: 5000 }).catch(() => undefined);
    }
  }

  async loadLazyContent() {
    await this.page.evaluate(async () => {
      const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
      let previousHeight = 0;
      for (let step = 0; step < 30; step++) {
        window.scrollBy(0, 900);
        await wait(200);
        const height = document.body.scrollHeight;
        const atBottom = window.scrollY + window.innerHeight >= height - 4;
        if (atBottom && height === previousHeight) break;
        previousHeight = height;
      }
      window.scrollTo(0, 0);
    });
  }

  async copy(text: string): Promise<Locator> {
    return this.page.locator("main").getByText(text, { exact: true }).filter({ visible: true });
  }

  async link(name: string, href: string): Promise<Locator> {
    return this.page
      .locator("main")
      .locator(`a[href="${href}"]`)
      .filter({ hasText: name, visible: true })
      .first();
  }

  async medicareFootnote(): Promise<Locator> {
    return this.page
      .locator("main")
      .getByText(/FOR \$50 PER MONTH AFTER APPROVAL:.*https:\/\/www\.medicare\.gov\/coverage\/weight-loss-drugs/s)
      .filter({ visible: true });
  }

  async tab(name: string): Promise<Locator> {
    return this.page.getByRole("tab", { name, exact: true });
  }

  async transcriptLine(line: string): Promise<Locator> {
    return this.page.locator("main").getByText(line, { exact: false }).filter({ visible: true }).first();
  }

  async viewTranscript(): Promise<Locator> {
    return this.page.getByRole("button", { name: "View transcript" });
  }

  async productsJump(): Promise<Locator> {
    return this.page.locator("main a[href='#bnts-disc5']").filter({ visible: true });
  }

  async jumpTarget(href: string): Promise<Locator> {
    return this.page.locator(`[id="${href.slice(1)}"]`);
  }

  async scrollToTop() {
    await this.page.evaluate(() => window.scrollTo(0, 0));
  }

  async visibleJumpLinks(): Promise<{ index: number; text: string; href: string }[]> {
    const anchors = this.page.locator("main a[href^='#']");
    const visible: { index: number; text: string; href: string }[] = [];
    const count = await anchors.count();

    for (let index = 0; index < count; index++) {
      const anchor = anchors.nth(index);
      if (!(await anchor.isVisible())) continue;
      const label = (await anchor.getAttribute("aria-label"))?.replace(/\s+/g, " ").trim();
      visible.push({
        index,
        text: label || ((await anchor.innerText()) || "").replace(/\s+/g, " ").trim(),
        href: (await anchor.getAttribute("href")) || "",
      });
    }

    return visible;
  }

  async jumpLink(index: number): Promise<Locator> {
    return this.page.locator("main a[href^='#']").nth(index);
  }

  async isAfter(earlier: Locator, later: Locator): Promise<boolean> {
    const earlierElement = await earlier.elementHandle();
    return later.evaluate((laterElement, earlierNode) => {
      if (!(earlierNode instanceof Element)) return false;
      return Boolean(earlierNode.compareDocumentPosition(laterElement) & Node.DOCUMENT_POSITION_FOLLOWING);
    }, earlierElement);
  }

  async isInside(parent: Locator, child: Locator): Promise<boolean> {
    const parentElement = await parent.elementHandle();
    return child.evaluate((childElement, parentNode) => {
      if (!(parentNode instanceof Element)) return false;
      return parentNode.contains(childElement) && parentNode !== childElement;
    }, parentElement);
  }
}

export async function openWeightLossVariation(browser: Browser): Promise<{
  page: Page;
  context: BrowserContext;
  value: number;
}> {
  let lastValue = 0;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      locale: "en-US",
      timezoneId: "America/New_York",
      extraHTTPHeaders: {
        "Accept-Language": "en-US,en;q=0.9",
      },
      ignoreHTTPSErrors: true,
    });
    const page = await context.newPage();

    try {
      const value = await readGroupingValue(page);
      lastValue = value;
      if (value > VARIATION_MINIMUM) {
        return { page, context, value };
      }
    } catch {
      lastValue = 0;
    }

    await context.close();
  }

  throw new Error(
    `Variation did not load after ${MAX_ATTEMPTS} tries. Last bntsTestGrouping_100_value was ${lastValue}. A value above ${VARIATION_MINIMUM} is required.`
  );
}

async function readGroupingValue(page: Page): Promise<number> {
  const logged = new Promise<number>((resolve, reject) => {
    const timer = setTimeout(() => {
      page.off("console", onConsole);
      reject(new Error("bntsTestGrouping_100_value was not logged"));
    }, 40000);

    const onConsole = (message: ConsoleMessage) => {
      const match = message.text().match(/bntsTestGrouping_100_value:\s*(\d+)/);
      if (!match) return;
      clearTimeout(timer);
      page.off("console", onConsole);
      resolve(Number(match[1]));
    };

    page.on("console", onConsole);
  });

  const navigation = page.goto(WEIGHT_LOSS_URL, { waitUntil: "domcontentloaded" });
  return Promise.all([logged, navigation]).then(([value]) => value);
}
