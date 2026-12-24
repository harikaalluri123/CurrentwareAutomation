import { BrowserContext, expect, Locator, test } from "@playwright/test";
import { openWeightLossVariation, WeightLossPage } from "@pages/weightLossPage";

const CONSULT_HREF =
  "https://www.cvs.com/scheduling/location-entry?lob=mc&flow=core&rfvMappingId=252&rfvId=600000037&entryFlow=mcService&icid=glp1_hub_control";

const copy = [
  "A GLP-1 medication could be right for you",
  "Get an online consultation through MinuteClinic® for just $29* — no subscription required. For GLP-1 prescriptions at CVS Pharmacy®, many patients may have copays as low as $25* a month with commercial insurance and a manufacturer coupon, or pay as low as $149* a month without insurance and with a manufacturer coupon.",
  "CVS pharmacists answer your GLP-1 questions",
  "Our pharmacists explain how GLP-1s work, common side effects, costs and the support available throughout your journey.",
  "GLP-1 side effects and how to help manage them",
  "Explore common and other possible side effects of GLP-1 medications and how they may be addressed.",
  "Check if a GLP-1 may be right for you",
  "Get 24/7 online access to weight-loss care through MinuteClinic for only $29.* Check your GLP-1 eligibility with a licensed provider online and find out if a GLP-1 prescription is right for you.*",
  "GLP-1 medications may be more affordable than you think",
  "If you have a prescription for GLP-1 medication, we can help you navigate the most affordable pricing for you. Learn more about affordability.",
  "Using commercial insurance",
  "Speak with your pharmacy team or health plan about your copay. You may be able to reduce your copay with a manufacturer coupon.",
  "Paying out of pocket",
  "Speak with your pharmacy team about self-pay options. You may be able to reduce the cost of GLP-1s with a manufacturer coupon.",
  "Have Medicare Part D coverage",
  "Through the Medicare GLP-1 Bridge program, eligible Medicare patients meeting clinical criteria may be able to receive select GLP-1 weight-loss medications for $50 per month after approval.*",
  "Here for you every step of the way",
  "Pharmacist support",
  "CVS® pharmacists are here to help fill prescriptions and answer questions about your GLP-1 treatment — from managing medications to understanding side effects and navigating affordability.",
  "Weight-loss informational resources",
  "November 05, 2026",
  "| 10 minutes to read",
  "Cardiovascular health: How healthy habits and certain GLP-1 medications can help make a difference",
  "October 06, 2026",
  "| 5 minutes to read",
  "Why weight loss plateaus happen, and how GLP-1 medications might help",
  "September 11, 2026",
  "| 8 minutes to read",
  "What is a calorie deficit?",
  "Where you get your medicine matters®",
  "Have questions? Your CVS Pharmacy has a team to help.",
  "If you have questions about your GLP-1 weight-loss medications, including how to take them, what to expect, how they fit into your medication regimen or potential side effects, your neighborhood pharmacist is here to help.",
  "*FOR $29: For weight-loss-related consultation at MinuteClinic® only. Does not include the price of laboratory tests required.",
  "*FOR AS LOW AS $25: Terms and conditions apply. As low as $25 copay with manufacturer coupon for eligible commercial insurance patients on qualifying dose. Pricing does not reflect cash price. Availability subject to change.",
  "*FOR AS LOW AS $149: Terms and conditions apply. As low as $149 with manufacturer coupon for eligible self-pay patients on qualifying dose and brand prescriptions. Pricing does not reflect cash price. Availability subject to change.",
  "*FOR CVS® PHARMACISTS ANSWER YOUR GLP-1 QUESTIONS VIDEO: Recorded on 3/10/2026. Information provided is based on FDA-approved prescribing information and publicly available information. This does not constitute medical advice. Please speak with your provider to determine if any medication is right for you.",
  "*FOR WHAT TO EXPECT ALONG THE WAY: Information provided does not cover all information relevant to the use of GLP-1 medications. For questions about GLP-1 medications, speak with a health care provider. GLP-1 prescriptions are based on medical evaluation and are not appropriate for all patients. GLP-1 medications may cause serious side effects. Consult the pharmaceutical packaging for each GLP-1 medication for a complete list of drug side effects, warnings, safety information, interactions and additional information. Insurance coverage for GLP-1 medications varies widely by plan, and some GLP-1 medications may not be covered by insurance.",
  "*FOR PRESCRIPTION IS RIGHT FOR YOU: MinuteClinic® providers can prescribe GLP-1 agonists to patients who meet clinical eligibility criteria. GLP-1 supplies are not guaranteed to be available at a patient's pharmacy of choice and the medication may not be covered by insurance. GLP-1 prescribing may not be available in all states. Compounded GLP-1 and controlled substance medications for weight loss are not prescribed at MinuteClinic (includes phentermine, among others).",
  "*FOR FIND PRODUCTS YOU MAY NEED ALONG YOUR JOURNEY: Talk to your health care provider if you have questions about GLP-1 medication and before starting any side effect support products. Consult your health care provider before taking any vitamins or supplements. These statements have not been evaluated by the Food and Drug Administration. These products are not intended to diagnose, treat, cure or prevent any disease.",
];

const landingLinks = [
  {
    name: "Book a $29 online consultation",
    href: CONSULT_HREF,
  },
  {
    name: "Discover more about GLP-1s",
    href: "https://www.cvs.com/learn/health/weight-management?icid=glp1-lp-wz-discovermore",
  },
  {
    name: "Learn about GLP-1 side effects",
    href: "https://www.cvs.com/learn/health/weight-management/glp-1-side-effects-and-management?icid=glp1-lp-wz-glp1-side-effects",
  },
  {
    name: "Book $29 online consultation",
    href: CONSULT_HREF,
  },
  {
    name: "Learn more about affordability",
    href: "/learn/health/weight-management/glp-1-insurance-cost-guide?icid=glp1_hub_control-learn-affordability",
  },
  {
    name: "Explore pharmacy services",
    href: "/pharmacy?icid=glp1-lp-rxservices",
  },
  {
    name: "Cardiovascular health: How healthy habits and certain GLP-1 medications can help make a difference",
    href: "https://www.cvs.com/learn/health/weight-management/glp-1-medications-and-heart-health?icid=glp1-lp-wz-glp1-info-slot1",
  },
  {
    name: "Why weight loss plateaus happen, and how GLP-1 medications might help",
    href: "https://www.cvs.com/learn/health/weight-management/weight-loss-plateaus?icid=glp1-lp-wz-glp1-info-slot2",
  },
  {
    name: "What is a calorie deficit?",
    href: "https://www.cvs.com/learn/health/weight-management/calorie-deficit?icid=glp1-lp-wz-glp1-info-slot3",
  },
  {
    name: "Explore weight-loss topics",
    href: "/learn/health/weight-management?icid=glp1-lp-wz-weightloss",
  },
  {
    name: "Find your nearest CVS store",
    href: "/store-locator/landing?icid=glp1-lp-storelocator",
  },
  {
    name: "https://www.medicare.gov/coverage/weight-loss-drugs",
    href: "https://www.medicare.gov/coverage/weight-loss-drugs",
  },
];

const tabs = [
  {
    name: "MinuteClinic consultations",
    heading: "MinuteClinic® consultations",
    body: "Access 24/7 online weight-loss care starting at only $29.* Check your GLP-1 eligibility with a licensed provider virtually and find out if a GLP-1 prescription is right for you.*",
    linkName: "Learn about MinuteClinic weight-loss online consultations",
    href: "/minuteclinic/services/weight-loss-program?icid=glp1-lp-schedule-consult-mc",
  },
  {
    name: "Wellness products",
    heading: "Products to support your goals",
    body: "Find products you may need along your journey,* from snacks and supplements to hydration, digestive support and more.",
    linkName: "Shop support products",
    href: "/shop/merch/glp-1-wellness-products?widgetID=7vd3l6w4&icid=glp1-lp-shop-support-products",
  },
];

const transcriptLines = [
  "Confused about GLP-1s? You're not alone.",
  "What is a GLP-1?",
  "GLP-1 stands for glucagon-like peptide-1",
  "How do GLP-1s work?",
  "Are GLP-1s the same as Ozempic®?",
  "Do I still need to eat well and exercise on a GLP-1?",
  "Are GLP-1s effective? Are there side effects for GLP-1s?",
  "Can CVS® help me manage the cost of GLP-1s?",
  "Can CVS help me with my GLP-1 journey?",
  "How else can CVS help me with my weight-loss journey?",
];

const jumpLinks = [
  { text: "$29*", href: "#disc1" },
  { text: "as low as $25*", href: "#disc2" },
  { text: "as low as $149*", href: "#disc3" },
  { text: "Learn about GLP-1 savings", href: "#bnts_running_id_5" },
  { text: "$29.*", href: "#disc1" },
  { text: "prescription is right for you.*", href: "#bnts-disc3" },
  { text: "$50 per month after approval.*", href: "#bnts-disc4" },
  { text: "Back to content for footnote 1", href: "#asterisk1" },
  { text: "Back to content for footnote 2", href: "#asterisk2" },
  { text: "Back to content for footnote 3", href: "#asterisk3" },
  { text: "Back to content for footnote", href: "#bnts-asterisk1" },
  { text: "Back to content for footnote", href: "#bnts-asterisk2" },
  { text: "Back to content for footnote", href: "#bnts-asterisk3" },
  { text: "Back to content for footnote", href: "#bnts-asterisk4" },
  { text: "Back to content for footnote", href: "#bnts-asterisk5" },
];

const hiddenOnVariation = [
    "One spot for affordable GLP-1 options",
    "Navigating GLP-1 affordability at CVS Pharmacy®",
    "Understanding GLP-1 medications",
  ];
  
let context: BrowserContext;
let weightLoss: WeightLossPage;

test.describe("Weight loss variation when grouping value is above 50", () => {
  test.beforeAll(async ({ browser }) => {
    const opened = await openWeightLossVariation(browser);
    context = opened.context;

    weightLoss = new WeightLossPage(opened.page);
    await weightLoss.dismissPopups();
    await weightLoss.loadLazyContent();
    await weightLoss.dismissPopups();
  });

  test.afterAll(async () => {
    await context?.close();
  });

  test("full variation copy", async () => {
    const quickLinks = [
      { name: "Learn about GLP-1 savings", href: "#bnts_running_id_5" },
      landingLinks[0],
      landingLinks[1],
    ];
    let previous: Locator | undefined;

    for (const text of copy) {
      const matches = await weightLoss.copy(text);
      await expect(matches, text).toHaveCount(1);
      const current = matches.first();
      if (previous) {
        expect(await weightLoss.isAfter(previous, current), text).toBe(true);
      }
      previous = current;

      if (text.startsWith("Get an online consultation through MinuteClinic")) {
        for (const link of quickLinks) {
          const quickLink = await weightLoss.link(link.name, link.href);
          await expect(quickLink, link.name).toBeVisible();
          expect(await weightLoss.isAfter(previous, quickLink), link.name).toBe(true);
          previous = quickLink;
        }
      }
    }

    for (const text of hiddenOnVariation) {
      await expect(await weightLoss.copy(text)).toHaveCount(0);
    }

    await expect(await weightLoss.medicareFootnote()).toHaveCount(1);

    for (const link of landingLinks) {
      await expect(await weightLoss.link(link.name, link.href), link.name).toBeVisible();
    }
  });

  test("support tabs, transcript, and their URLs", async () => {
    await weightLoss.dismissPopups();

    for (const tab of tabs) {
      await (await weightLoss.tab(tab.name)).click();
      await expect(await weightLoss.copy(tab.heading)).toHaveCount(1);
      await expect(await weightLoss.copy(tab.body)).toHaveCount(1);
      await expect(await weightLoss.link(tab.linkName, tab.href), tab.linkName).toBeVisible();
    }

    await (await weightLoss.tab("Prescriptions")).click();
    await (await weightLoss.viewTranscript()).click();

    for (const line of transcriptLines) {
      await expect(await weightLoss.transcriptLine(line)).toBeVisible();
    }
  });

  test("jump links from the top of the page to the footnotes", async () => {
    await weightLoss.dismissPopups();
    await weightLoss.scrollToTop();

    const visible = await weightLoss.visibleJumpLinks();
    expect(visible.map(({ text, href }) => ({ text, href }))).toEqual(jumpLinks);

    for (const jump of visible) {
      if (jump.href === "#bnts-asterisk5") {
        await (await weightLoss.tab("Wellness products")).click();
        const productsJump = await weightLoss.productsJump();
        await expect(productsJump).toBeVisible();
        await productsJump.click();
        await expect((await weightLoss.jumpTarget("#bnts-disc5")).first()).toBeInViewport();
      }

      const anchor = await weightLoss.jumpLink(jump.index);
      await anchor.scrollIntoViewIfNeeded();
      await anchor.click();

      const target = await weightLoss.jumpTarget(jump.href);
      if (jump.href === "#bnts-asterisk1" || jump.href === "#bnts-asterisk2") {
        await expect(target, `${jump.text} -> ${jump.href}`).toHaveCount(0);
        continue;
      }

      await expect(target.first(), `${jump.text} -> ${jump.href}`).toBeInViewport();
    }
  });
});
