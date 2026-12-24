import { defineConfig, devices } from '@playwright/test';
import { lambdaProjectUse, lambdaTestFiles } from './utils/lambdaTest';

// One LambdaTest city per state that has an IP exit.
// Arkansas, Kentucky, Oregon, Rhode Island, and Vermont are not in LambdaTest.
const cvsp1286Locations = [
  { key: "denver", label: "Denver, Colorado" },
  { key: "honolulu", label: "Honolulu, Hawaii" },
  { key: "new orleans", label: "New Orleans, Louisiana" },
  { key: "boston", label: "Boston, Massachusetts" },
  { key: "charlotte", label: "Charlotte, North Carolina" },
  { key: "sioux falls", label: "Sioux Falls, South Dakota" },
  { key: "ashburn", label: "Ashburn, Virginia" },
  { key: "detroit", label: "Detroit, Michigan" },
  { key: "las vegas", label: "Las Vegas, Nevada" },
  { key: "los angeles", label: "Los Angeles, California" },
  { key: "chicago", label: "Chicago, Illinois" },
];

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  timeout: 20 * 60 * 1000,
  expect: {
    timeout: 60000,
  },
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries:0,
  /* Opt out of parallel tests on CI. */
 // workers: process.env.CI ? 1 : undefined,
  workers: process.env.CI ? 1 : 1,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['allure-playwright']
  ],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    headless: false,
    screenshot: 'only-on-failure',
    video: {
      mode: 'on',
      size: { width: 1440, height: 900 },
    }, 
    ignoreHTTPSErrors: true,
    actionTimeout: 90000,
    navigationTimeout: 90000, 
    launchOptions: {
      slowMo: 500,
      args: [
        '--disable-save-password-bubble',
        '--disable-features=PasswordManagerOnboarding,PasswordManager',
        '--disable-password-manager',
        '--disable-autofill',
        '--disable-infobars'
      ]
    },
 
    
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      testIgnore: lambdaTestFiles,
      use: {
        // Do not spread devices['Desktop Chrome'] — its User-Agent is outdated
        // and CVS/Akamai often returns Access Denied for that mismatch.
        channel: (process.env.BROWSER_CHANNEL as 'chrome' | 'msedge') || 'chrome',
        viewport: { width: 1440, height: 900 },
        locale: 'en-US',
        timezoneId: 'America/New_York',
        extraHTTPHeaders: {
          'Accept-Language': 'en-US,en;q=0.9',
        },
        launchOptions: {
          slowMo: 300,
          args: [
            '--disable-blink-features=AutomationControlled',
            '--disable-save-password-bubble',
            '--disable-features=PasswordManagerOnboarding,PasswordManager',
            '--disable-password-manager',
            '--disable-autofill',
            '--disable-infobars',
            '--no-default-browser-check',
            '--no-first-run',
          ],
        },
      },
    },

    {
      name: 'lambdatest-nyc',
      testMatch: ["**/Tickets/CVSP_1066_1110.spec.ts"],
      use: lambdaProjectUse("ny", {
        build: "CVSP_1066_1110",
        name: "Async Banners - MC Site Placements",
      }),
    },

    ...cvsp1286Locations.map((location) => ({
      name: `lambdatest-1286-${location.key.replace(/\s+/g, "-")}`,
      testMatch: ["**/Tickets/CVSP_1286.spec.ts"],
      use: lambdaProjectUse(location.key, {
        build: "CVSP_1286",
        name: `Async banners - ${location.label}`,
      }),
    })),

    {
      name: 'lambdatest-530',
      testMatch: ["**/Tickets/CVSP_530.spec.ts"],
      use: lambdaProjectUse("ny", {
        build: "CVSP_530",
        name: "COVID sticky schedule CTA",
      }),
    },

    {
      name: 'lambdatest-531',
      testMatch: ["**/Tickets/CVSP_531.spec.ts"],
      use: lambdaProjectUse("ny", {
        build: "CVSP_531",
        name: "Immunizations sticky schedule CTA",
      }),
    },

    {
      name: 'lambdatest-532',
      testMatch: ["**/Tickets/CVSP_532.spec.ts"],
      use: lambdaProjectUse("ny", {
        build: "CVSP_532",
        name: "Flu sticky schedule CTA",
      }),
    },

    {
      name: 'lambdatest-398',
      testMatch: ["**/Tickets/CVSP_398.spec.ts"],
      use: lambdaProjectUse("ny", {
        build: "CVSP_398",
        name: "Refill sticky sign in CTA",
      }),
    },

    {
      name: 'lambdatest-429',
      testMatch: ["**/Tickets/CVSP_429.spec.ts"],
      use: lambdaProjectUse("ny", {
        build: "CVSP_429",
        name: "Transfer sticky CTA",
      }),
    },

    {
      name: 'lambdatest-1181',
      testMatch: ["**/Tickets/CVSP_1181.spec.ts"],
      use: lambdaProjectUse("ny", {
        build: "CVSP_1181",
        name: "GLP-1 sticky Get started today",
      }),
    },

    {
      name: 'lambdatest-639',
      testMatch: ["**/Tickets/CVSP_639.spec.ts"],
      use: lambdaProjectUse("ny", {
        build: "CVSP_639",
        name: "Oak Street sticky find a clinic CTA",
      }),
    },

    // {
    //   name: 'iphone-15-pro',
    //   use: {
    //     ...devices['iPhone 15 Pro'],
    //     locale: 'en-US',
    //     timezoneId: 'America/New_York',
    //     extraHTTPHeaders: {
    //       'Accept-Language': 'en-US,en;q=0.9',
    //     },
    //   },
    // },
    // {
    //   name: 'ipad-air-4',
    //   use: {
    //     ...devices['iPad Pro 11'],
    //     // iPad Air 4th gen CSS viewport (Playwright has no Air 4 preset).
    //     viewport: { width: 820, height: 1180 },
    //     locale: 'en-US',
    //     timezoneId: 'America/New_York',
    //     extraHTTPHeaders: {
    //       'Accept-Language': 'en-US,en;q=0.9',
    //     },
    //   },
    // },

    // {
    //   name: 'firefox',
    //   use: {
    //     ...devices['Desktop Firefox'],
    //     viewport: { width: 1440, height: 900 },
    //     locale: 'en-US',
    //     timezoneId: 'America/New_York',
    //     extraHTTPHeaders: {
    //       'Accept-Language': 'en-US,en;q=0.9',
    //     },
    //     launchOptions: {
    //       slowMo: 300,
    //     },
    //   },
    // },

    // {
    //   name: 'webkit',
    //   use: {
    //     ...devices['Desktop Safari'],
    //     viewport: { width: 1440, height: 900 },
    //     locale: 'en-US',
    //     timezoneId: 'America/New_York',
    //     extraHTTPHeaders: {
    //       'Accept-Language': 'en-US,en;q=0.9',
    //     },
    //     launchOptions: {
    //       slowMo: 300,
    //     },
    //   },
    // },

    // {
    //   name: 'msedge',
    //   use: {
    //     channel: 'msedge',
    //     viewport: { width: 1440, height: 900 },
    //     locale: 'en-US',
    //     timezoneId: 'America/New_York',
    //     extraHTTPHeaders: {
    //       'Accept-Language': 'en-US,en;q=0.9',
    //     },
    //     launchOptions: {
    //       slowMo: 300,
    //       args: [
    //         '--disable-blink-features=AutomationControlled',
    //         '--disable-save-password-bubble',
    //         '--disable-features=PasswordManagerOnboarding,PasswordManager',
    //         '--disable-password-manager',
    //         '--disable-autofill',
    //         '--disable-infobars',
    //         '--no-default-browser-check',
    //         '--no-first-run',
    //       ],
    //     },

    //   },
    // },

    // /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
