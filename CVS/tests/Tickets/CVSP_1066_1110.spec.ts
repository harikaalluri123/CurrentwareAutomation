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

test.describe("MC | Add Weight Loss to Async banner MC HP", () => {
    test(
        "Request a care consult link in New York",
        {
            tag: ["@1066", "@1110"],
        },
        async () => {
            const minuteClinicPage = new MinuteClinicPage(page);
            await minuteClinicPage.openMinuteClinic();
            await acceptCookiesIfShown(page);
            await expect(minuteClinicPage.consultLink).toBeVisible();
            await expect(minuteClinicPage.consultLink).toHaveAttribute(
                "href",
                minuteClinicPage.consultHref
            );
            await minuteClinicPage.consultLink.click();
            await expect(page).toHaveURL(minuteClinicPage.consultHref);
        }
    );

    const asyncBanners = [
        {
            name: "Pinkeye",
            url: "https://www.cvs.com/minuteclinic/services/pink-eye",
            icon: "https://www.cvs.com/content/dam/enterprise/cvsretail/root/minuteclinic/services/pink-eye/W8294250HS26_MC-HP_Async-banner_care-consults-XT/card/card-icon-pink-eye.svg",
            href: "https://www.cvs.com/scheduling/location-entry?lob=mc&flow=core&rfvMappingId=24&rfvId=4&entryFlow=async&source=async_marketing&icid=mcpe-asyncbanner-consult",
        },
        {
            name: "Acne",
            url: "https://www.cvs.com/minuteclinic/services/acne",
            icon: "https://www.cvs.com/content/dam/enterprise/cvsretail/root/minuteclinic/services/acne/W8294250HS26_MC-HP_Async-banner_care-consults-XT/card/card-icon-acne.svg",
            href: "https://www.cvs.com/scheduling/location-entry?lob=mc&flow=core&rfvMappingId=31&rfvId=6&entryFlow=async&source=async_marketing&icid=mcac-asyncbanner-consult",
        },
        {
            name: "UTI",
            url: "https://www.cvs.com/minuteclinic/services/urinary-tract-and-bladder-infections",
            icon: "https://www.cvs.com/content/dam/enterprise/cvsretail/root/minuteclinic/services/urinary-tract-and-bladder-infections/W8294250HS26_MC-HP_Async-banner_care-consults-XT/card/card-icon-uti.svg",
            href: "https://www.cvs.com/scheduling/location-entry?lob=mc&flow=core&rfvMappingId=48&rfvId=23&entryFlow=async&source=async_marketing&icid=mcuti-asyncbanner-consult",
        },
        {
            name: "Sinus",
            url: "https://www.cvs.com/minuteclinic/services/sinus-infections-and-congestion",
            icon: "https://www.cvs.com/content/dam/enterprise/cvsretail/root/minuteclinic/services/sinus-infections-and-congestion/W8294250HS26_MC-HP_Async-banner_care-consults-XT/card/card-icon-sinus.svg",
            href: "https://www.cvs.com/scheduling/location-entry?lob=mc&flow=core&rfvMappingId=171&rfvId=24&entryFlow=async&source=async_marketing&icid=mcsi-asyncbanner-consult",
        },
    ];

    for (const banner of asyncBanners) {
        test(`${banner.name} Get started today async banner`, { tag: ["@1066", "@1110"] }, async () => {
            const minuteClinicPage = new MinuteClinicPage(page);
            const getStarted = minuteClinicPage.getStartedLink(banner.href);

            await minuteClinicPage.open(banner.url);
            await acceptCookiesIfShown(page);
            await expect(minuteClinicPage.cardIcon(banner.icon)).toBeVisible();
            await expect(getStarted).toBeVisible();
            await expect(getStarted).toHaveAttribute("href", banner.href);
            await getStarted.click();
            await expect(page).toHaveURL(banner.href);
        });
    }
});
