import { Page } from "@playwright/test";

export async function fitWindowOnScreen(page: Page) {
  const session = await page.context().newCDPSession(page);
  const { windowId } = await session.send("Browser.getWindowForTarget");
  await session.send("Browser.setWindowBounds", {
    windowId,
    bounds: { left: 0, top: 0, windowState: "normal" },
  });
}

export async function acceptCookiesIfShown(page: Page) {
  const cookieAccept = page.locator("#onetrust-accept-btn-handler");

  if (await cookieAccept.isVisible({ timeout: 5000 }).catch(() => false)) {
    await cookieAccept.click();
  }
}

export async function dismissExperienceDialog(page: Page, timeout = 15000) {
  const dialog = page.getByRole("dialog", {
    name: /improving your site experience/i,
  });
  const dialogClose = dialog.getByRole("button", { name: /^Close$/i });
  const bannerClose = page
    .locator("#onetrust-consent-sdk")
    .getByRole("button", { name: /^Close$/i });
  const accept = page.locator("#onetrust-accept-btn-handler");
  const close = dialogClose.or(bannerClose).or(accept).first();

  try {
    await close.waitFor({ state: "visible", timeout });
  } catch {
    return;
  }

  await close.click({ timeout: 3000 });
  await dialog.waitFor({ state: "hidden", timeout: 10000 }).catch(() => undefined);
}
