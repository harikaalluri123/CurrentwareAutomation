async (page) => {
  const dialogs = [];
  page.on("dialog", async (dialog) => {
    dialogs.push(dialog.message());
    await dialog.dismiss();
  });

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("https://www-qa2.cvs.com/content/weight-loss", {
    waitUntil: "domcontentloaded",
  });
  await page.waitForSelector("#content__main > .aem-Grid > div", {
    timeout: 30000,
  });

  const cssPath =
    "C:/CVSHealth/CVS/clientlibs/enterprise-accordion-2026101515224.css";
  const jsPath =
    "C:/CVSHealth/CVS/clientlibs/enterprise-accordion-2026101515224.js";
  await page.addStyleTag({ path: cssPath });
  await page.addScriptTag({ path: jsPath });

  const video = page.locator(".bnts-video-component");
  let appeared = false;
  try {
    await video.waitFor({ state: "attached", timeout: 8000 });
    appeared = true;
  } catch (e) {
    appeared = false;
  }

  const details = await page.evaluate(() => {
    const component = document.querySelector(".bnts-video-component");
    const heading = component?.querySelector("h2")?.innerText?.trim() || "";
    const body = component?.querySelector("p")?.innerText?.trim() || "";
    const play = component?.querySelector(".video__thumbnail--playbutton");
    const transcript = component?.querySelector("button span")?.innerText?.trim() || "";
    const thumb = component?.querySelector("img.video__thumbnail");
    const iframe = component?.querySelector("iframe");
    const rect = component?.getBoundingClientRect();
    const style = component ? getComputedStyle(component) : null;
    const ids = [...document.querySelectorAll("#content__main > .aem-Grid > div")]
      .slice(0, 12)
      .map((el, index) => ({
        index,
        id: el.id,
        cls: el.className.split(" ").slice(0, 3).join(" "),
        text: (el.innerText || "").trim().replace(/\s+/g, " ").slice(0, 90),
      }));
    return {
      heading,
      body,
      hasPlay: !!play,
      playLabel: play?.getAttribute("aria-label") || "",
      transcript,
      thumbSrc: thumb?.getAttribute("src") || "",
      thumbAlt: thumb?.getAttribute("alt") || "",
      iframeSrc: iframe?.getAttribute("src") || "",
      display: style?.display || "",
      visibility: style?.visibility || "",
      width: rect ? Math.round(rect.width) : 0,
      height: rect ? Math.round(rect.height) : 0,
      ids,
    };
  });

  return { appeared, dialogs, details };
};
