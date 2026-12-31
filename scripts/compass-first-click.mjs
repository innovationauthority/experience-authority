import assert from "node:assert/strict";
import { chromium, expect } from "@playwright/test";

// Keep the streamed HTML and its inline reveal script, delay the application
// bundle until after the first real touch or keyboard interaction.
const base = process.env.EA_TEST_URL || "http://127.0.0.1:3100";
const browser = await chromium.launch({
  executablePath: process.env.EA_CHROME_PATH || undefined,
});
const check = expect.configure({ timeout: 45000 });
try {
  for (const width of [390, 1440]) {
    const mobile = width === 390;
    const page = await browser.newPage({
      viewport: { width, height: 860 },
      isMobile: mobile,
      hasTouch: mobile,
    });
    page.setDefaultTimeout(45000);
    let resume;
    const gate = new Promise((resolve) => {
      resume = resolve;
    });
    try {
      await page.route("**/*", async (route) => {
        const type = route.request().resourceType();
        if (type === "image" || type === "font") return route.abort();
        if (type === "script") await gate;
        return route.continue();
      });
      await page.goto(base + "/explore", { waitUntil: "commit" });
      const summary = page.locator(".compass-filter-button");
      const extra = page.locator("#compass-filters");
      const city = page.locator("#location-input");
      const more = page.locator(".compass-load-more button");
      const cards = page.locator(".experience-card");
      await check(more).toBeVisible();
      await check(cards).toHaveCount(9);
      await more.click();
      await page.waitForURL(/shown=18/, { waitUntil: "commit" });
      await check(cards).toHaveCount(18);
      await check(summary).toBeVisible();
      await check(extra).toBeHidden();
      if (mobile) await summary.tap();
      else await summary.press("Enter");
      await check(extra).toBeVisible();
      await check(page.locator(".compass-preparing")).toBeVisible();
      const search = page.locator("#compass-query-input");
      await search.fill("Kyoto");
      resume();
      await check(city).toBeEnabled();
      await check(city).toBeVisible();
      await check(search).toHaveValue("Kyoto");
      await check(page.locator(".compass-preparing")).toHaveCount(0);
      await check(extra).toBeVisible();
      const widths = await page.evaluate(() =>
        [".compass-finder", "#compass-filters"].map(
          (key) => document.querySelector(key).getBoundingClientRect().width,
        ),
      );
      assert.ok(Math.abs(widths[0] - widths[1]) <= 3, JSON.stringify(widths));
      await summary.press("Space");
      await check(extra).toBeHidden();
      console.log(
        "PASS",
        width,
        "first page expansion, early filters, retained query, close",
      );
    } finally {
      resume();
      await page.close();
    }
  }
} finally {
  await browser.close();
}
