import { Locator, Page } from "@playwright/test";

export class MinuteClinicPage {
  readonly consultHref =
    "https://www.cvs.com/minuteclinic/care-consult?icid=mchome-asyncbanner-consult";

  readonly consultLink: Locator;

  constructor(private page: Page) {
    this.consultLink = page.getByRole("link", {
      name: "Request a care consult",
    });
  }

  async openMinuteClinic() {
    await this.open("https://www.cvs.com/minuteclinic");
  }

  async open(url: string) {
    await this.page.goto(url, { waitUntil: "domcontentloaded" });
  }

  cardIcon(src: string) {
    return this.page.locator(`img[src="${src}"]`);
  }

  getStartedLink(href: string) {
    return this.page.locator(`a[href="${href}"]`, {
      hasText: "Get started today",
    });
  }

  asyncBanner() {
    return this.page.locator('[class*="bntsbanner-"]');
  }

  asyncBannerHeading() {
    return this.asyncBanner().getByRole("heading", {
      name: "Care on your schedule. No appointment needed.",
      exact: true,
    });
  }

  asyncBannerBody() {
    return this.asyncBanner().locator("p").filter({
      hasText:
        "You can now get care for this service with a Care Consult. Answer a few questions and hear back from a licensed provider — no appointment needed.",
    });
  }

  asyncBannerIcon(src: string) {
    return this.asyncBanner().locator(`img[src="${src}"]`);
  }

  asyncBannerLink(href: string) {
    return this.asyncBanner().locator(`a[href="${href}"]`, {
      hasText: "Get Started today",
    });
  }
}
