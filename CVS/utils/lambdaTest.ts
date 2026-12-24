import fs from "fs";
import path from "path";
import type { Page, PlaywrightTestConfig, TestInfo } from "@playwright/test";

function loadEnvFile() {
  const envPath = path.join(process.cwd(), ".env");
  if (!fs.existsSync(envPath)) return;

  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const separator = trimmed.indexOf("=");
    if (separator === -1) continue;
    const key = trimmed.slice(0, separator).trim();
    const value = trimmed.slice(separator + 1).trim();
    if (key && process.env[key] === undefined) process.env[key] = value;
  }
}

loadEnvFile();


export const LT_USERNAME = process.env.LT_USERNAME;
export const LT_ACCESS_KEY = process.env.LT_ACCESS_KEY;

//Tests that open Chrome on LambdaTest
export const lambdaTestFiles = [
  "**/Tickets/CVSP_1066_1110.spec.ts",
  "**/Tickets/CVSP_1286.spec.ts",
  "**/Tickets/CVSP_530.spec.ts",
  "**/Tickets/CVSP_531.spec.ts",
  "**/Tickets/CVSP_532.spec.ts",
  "**/Tickets/CVSP_398.spec.ts",
  "**/Tickets/CVSP_429.spec.ts",
  "**/Tickets/CVSP_1181.spec.ts",
  "**/Tickets/CVSP_639.spec.ts",
];

export const LAMBDA_WS_HOST = "wss://cdp.lambdatest.com/playwright";
export const LAMBDA_PLATFORM = "Windows 11";
export const LAMBDA_BROWSER = "Chrome";
export const LAMBDA_BROWSER_VERSION = "latest";
export const LAMBDA_PLAYWRIGHT_VERSION = "1.57.0";

type LambdaPlace = {
  geoLocation: string;
  locale: string;
  timezoneId: string;
  geolocation?: { latitude: number; longitude: number };
};

/** Short names. Anything else is sent to LambdaTest as the geoLocation code, for example "US/LA" or "GB". */
const lambdaPlaces: Record<string, LambdaPlace> = {
  ny: {
    geoLocation: "US/NYC",
    locale: "en-US",
    timezoneId: "America/New_York",
    geolocation: { latitude: 40.7128, longitude: -74.006 },
  },
  nyc: {
    geoLocation: "US/NYC",
    locale: "en-US",
    timezoneId: "America/New_York",
    geolocation: { latitude: 40.7128, longitude: -74.006 },
  },
  "new york": {
    geoLocation: "US/NYC",
    locale: "en-US",
    timezoneId: "America/New_York",
    geolocation: { latitude: 40.7128, longitude: -74.006 },
  },
  denver: {
    geoLocation: "Y6",
    locale: "en-US",
    timezoneId: "America/Denver",
    geolocation: { latitude: 39.7392, longitude: -104.9903 },
  },
  honolulu: {
    geoLocation: "U3",
    locale: "en-US",
    timezoneId: "Pacific/Honolulu",
    geolocation: { latitude: 21.3069, longitude: -157.8583 },
  },
  "new orleans": {
    geoLocation: "US/NO",
    locale: "en-US",
    timezoneId: "America/Chicago",
    geolocation: { latitude: 29.9511, longitude: -90.0715 },
  },
  boston: {
    geoLocation: "US/BO",
    locale: "en-US",
    timezoneId: "America/New_York",
    geolocation: { latitude: 42.3601, longitude: -71.0589 },
  },
  charlotte: {
    geoLocation: "US/CH",
    locale: "en-US",
    timezoneId: "America/New_York",
    geolocation: { latitude: 35.2271, longitude: -80.8431 },
  },
  "sioux falls": {
    geoLocation: "US/SFL",
    locale: "en-US",
    timezoneId: "America/Chicago",
    geolocation: { latitude: 43.546, longitude: -96.7313 },
  },
  ashburn: {
    geoLocation: "US/AB",
    locale: "en-US",
    timezoneId: "America/New_York",
    geolocation: { latitude: 39.0438, longitude: -77.4874 },
  },
  detroit: {
    geoLocation: "US/DET",
    locale: "en-US",
    timezoneId: "America/Detroit",
    geolocation: { latitude: 42.3314, longitude: -83.0458 },
  },
  "las vegas": {
    geoLocation: "US/LV",
    locale: "en-US",
    timezoneId: "America/Los_Angeles",
    geolocation: { latitude: 36.1699, longitude: -115.1398 },
  },
  "los angeles": {
    geoLocation: "US/LA",
    locale: "en-US",
    timezoneId: "America/Los_Angeles",
    geolocation: { latitude: 34.0522, longitude: -118.2437 },
  },
  chicago: {
    geoLocation: "US/CHI",
    locale: "en-US",
    timezoneId: "America/Chicago",
    geolocation: { latitude: 41.8781, longitude: -87.6298 },
  },
};

export function resolveLambdaLocation(location: string): LambdaPlace {
  const key = location.trim().toLowerCase();
  const known = lambdaPlaces[key];
  if (known) return known;

  return {
    geoLocation: location.trim().toUpperCase(),
    locale: "en-US",
    timezoneId: "UTC",
  };
}

type LambdaConnectInput = {
  geoLocation?: string;
  build?: string;
  name?: string;
};

export function requireLambdaCredentials(): void {
  if (!LT_USERNAME || !LT_ACCESS_KEY) {
    throw new Error(
      "Set LT_USERNAME and LT_ACCESS_KEY before running a LambdaTest test."
    );
  }
}

type LambdaStatusHooks = {
  afterEach: (
    hook: (
      args: { page: Page },
      testInfo: TestInfo
    ) => Promise<void>
  ) => void;
};

/** Send the Playwright result to LambdaTest. Otherwise a failed test still shows as passed. */
export function trackLambdaTestStatus(testRunner: LambdaStatusHooks): void {
  testRunner.afterEach(async ({ page }, testInfo) => {
    const status = testInfo.status === "passed" ? "passed" : "failed";
    const remark = (testInfo.error?.message ?? testInfo.title)
      .replace(/\s+/g, " ")
      .slice(0, 255);

    try {
      await page.evaluate(
        () => undefined,
        `lambdatest_action: ${JSON.stringify({
          action: "setTestStatus",
          arguments: { status, remark },
        })}`
      );
    } catch {
      // The browser can already be closed after a timeout.
    }
  });
}

export function lambdaWsEndpoint({
  geoLocation = resolveLambdaLocation("ny").geoLocation,
  build = "Playwright",
  name = "Playwright test",
}: LambdaConnectInput = {}): string | undefined {
  if (!LT_USERNAME || !LT_ACCESS_KEY) return undefined;

  const capabilities = {
    browserName: LAMBDA_BROWSER,
    browserVersion: LAMBDA_BROWSER_VERSION,
    "LT:Options": {
      platform: LAMBDA_PLATFORM,
      build,
      name,
      user: LT_USERNAME,
      accessKey: LT_ACCESS_KEY,
      network: true,
      video: true,
      console: true,
      geoLocation,
      playwrightClientVersion: LAMBDA_PLAYWRIGHT_VERSION,
    },
  };

  return `${LAMBDA_WS_HOST}?capabilities=${encodeURIComponent(JSON.stringify(capabilities))}`;
}

type LambdaProjectUse = NonNullable<
  NonNullable<PlaywrightTestConfig["projects"]>[number]["use"]
>;

type LambdaProjectOptions = {
  build?: string;
  name?: string;
};

/** Pass "ny" for New York. Pass a LambdaTest code such as "US/LA" or "GB" for another location. */
export function lambdaProjectUse(
  location = "ny",
  options: LambdaProjectOptions = {}
): LambdaProjectUse {
  const place = resolveLambdaLocation(location);
  const wsEndpoint = lambdaWsEndpoint({
    geoLocation: place.geoLocation,
    build: options.build ?? "Playwright",
    name: options.name ?? `Playwright ${place.geoLocation}`,
  });

  const use: LambdaProjectUse = {
    viewport: { width: 1440, height: 900 },
    locale: place.locale,
    timezoneId: place.timezoneId,
    ...(place.geolocation ? { geolocation: place.geolocation } : {}),
    permissions: ["geolocation"],
    extraHTTPHeaders: {
      "Accept-Language": "en-US,en;q=0.9",
    },
    video: "off",
    trace: "off",
    launchOptions: {
      slowMo: 0,
      args: [],
    },
  };

  if (wsEndpoint) {
    use.connectOptions = { wsEndpoint };
  }

  return use;
}
