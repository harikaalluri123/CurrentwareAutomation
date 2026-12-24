import { expect, test, type Page } from "@playwright/test";
import { MinuteClinicPage } from "@pages/minuteclinic";
import { acceptCookiesIfShown } from "@utils/common";
import { requireLambdaCredentials, trackLambdaTestStatus } from "@utils/lambdaTest";

trackLambdaTestStatus(test);

test.describe.configure({ mode: "serial" });

let page: Page;

test.beforeAll(async ({ browser }) => {
  requireLambdaCredentials();
  page = await browser.newPage();
});

test.afterAll(async () => {
  await page.context().close();
});

const commonIcon =
  "https://www.cvs.com/content/dam/enterprise/cvsretail/root/minuteclinic/care-consult/quick-links/icon-common.svg";
const maleIcon =
  "https://www.cvs.com/content/dam/enterprise/cvsretail/root/minuteclinic/care-consult/quick-links/icon-male.svg";
const medRxIcon =
  "https://www.cvs.com/content/dam/enterprise/cvsretail/root/minuteclinic/care-consult/quick-links/icon-med-rx.svg";

const asyncBanners = [
  {
    name: "COVID-19 treatment",
    url: "https://www.cvs.com/minuteclinic/services/covid-19-treatment",
    icon: commonIcon,
    href: "https://www.cvs.com/minuteclinic/care-consult?icid=mccovid-asyncbanner-consult",
  },
  {
    name: "Bronchitis and coughs",
    url: "https://www.cvs.com/minuteclinic/services/bronchitis-and-coughs",
    icon: commonIcon,
    href: "https://www.cvs.com/minuteclinic/care-consult?icid=mcbronchitis-asyncbanner-consult",
  },
  {
    name: "Flu-like symptoms",
    url: "https://www.cvs.com/minuteclinic/services/flu-like-symptoms",
    icon: commonIcon,
    href: "https://www.cvs.com/minuteclinic/care-consult?icid=mcflu-asyncbanner-consult",
  },
  {
    name: "Upper respiratory infections",
    url: "https://www.cvs.com/minuteclinic/services/upper-respiratory-infections",
    icon: commonIcon,
    href: "https://www.cvs.com/minuteclinic/care-consult?icid=mcuri-asyncbanner-consult",
  },
  {
    name: "Allergy symptoms",
    url: "https://www.cvs.com/minuteclinic/services/allergy-symptoms",
    icon: commonIcon,
    href: "https://www.cvs.com/minuteclinic/care-consult?icid=mcallergy-asyncbanner-consult",
  },
  {
    name: "Sore and strep throats",
    url: "https://www.cvs.com/minuteclinic/services/sore-and-strep-throats",
    icon: commonIcon,
    href: "https://www.cvs.com/minuteclinic/care-consult?icid=mcsorethroat-asyncbanner-consult",
  },
  {
    name: "Hair loss",
    url: "https://www.cvs.com/minuteclinic/services/hair-loss",
    icon: maleIcon,
    href: "https://www.cvs.com/minuteclinic/care-consult?icid=mchairloss-asyncbanner-consult",
  },
  {
    name: "Erectile dysfunction",
    url: "https://www.cvs.com/minuteclinic/services/erectile-dysfunction",
    icon: maleIcon,
    href: "https://www.cvs.com/minuteclinic/care-consult?icid=mced-asyncbanner-consult",
  },
  {
    name: "One-time medication renewal",
    url: "https://www.cvs.com/minuteclinic/services/one-time-medication-renewal",
    icon: medRxIcon,
    href: "https://www.cvs.com/minuteclinic/care-consult?icid=mcrx-asyncbanner-consult",
  },
  {
    name: "Rosacea",
    url: "https://www.cvs.com/minuteclinic/services/rosacea",
    icon: medRxIcon,
    href: "https://www.cvs.com/minuteclinic/care-consult?icid=mcrosacea-asyncbanner-consult",
  },
];

test.describe("MC | Async banners on new service pages", () => {
  for (const banner of asyncBanners) {
    test(`${banner.name} async banner`, { tag: ["@1286"] }, async () => {
      const minuteClinicPage = new MinuteClinicPage(page);
      const getStarted = minuteClinicPage.asyncBannerLink(banner.href);

      await minuteClinicPage.open(banner.url);
      await acceptCookiesIfShown(page);

      await expect(minuteClinicPage.asyncBannerHeading()).toBeVisible();
      await expect(minuteClinicPage.asyncBannerBody()).toBeVisible();
      await expect(minuteClinicPage.asyncBannerIcon(banner.icon)).toBeVisible();
      await expect(getStarted).toBeVisible();
      await expect(getStarted).toContainText("Get Started today");
      await expect(getStarted).toHaveAttribute("href", banner.href);

      await getStarted.click();
      await expect(page).toHaveURL(banner.href);
    });
  }
});
