import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
const base = new URL(process.env.EA_TEST_URL || "http://127.0.0.1:3100");
assert.ok(
  ["localhost", "127.0.0.1"].includes(base.hostname),
  "Use a local production build",
);
const map = await (await fetch(new URL("/sitemap.xml", base))).text();
const paths = [
  ...new Set(
    [...map.matchAll(/<loc>[^<]*?(\/experiences\/[^<]+)<\/loc>/g)].map(
      (m) => m[1],
    ),
  ),
];
assert.ok(paths.length, "No guide pages in sitemap");
const browser = await chromium.launch({
  executablePath: process.env.EA_CHROME_PATH || undefined,
});
const issues = [],
  sizes = new Map();
let index = 0,
  completed = 0;
async function worker() {
  const page = await browser.newPage({
    reducedMotion: "reduce",
    javaScriptEnabled: false,
  });
  while (index < paths.length) {
    const path = paths[index++];
    try {
      const response = await page.goto(new URL(path, base).href, {
        waitUntil: "domcontentloaded",
      });
      assert.equal(response.status(), 200);
      for (const width of [390, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        const frame = page.locator(".prototype-detail-photo");
        const result = await frame.evaluate(
          async (f) => {
            const img = f.querySelector("img");
            img.loading = "eager";
            const before = img.currentSrc;
            try {
              await img.decode();
            } catch (error) {
              // Resizing can cancel the old candidate while srcset changes.
              if (!img.currentSrc || img.currentSrc === before) throw error;
              await img.decode();
            }
            const r = f.getBoundingClientRect();
            return {
              w: r.width,
              h: r.height,
              fit: getComputedStyle(img).objectFit,
              filled:
                img.clientWidth === f.clientWidth &&
                img.clientHeight === f.clientHeight,
            };
          },
          undefined,
          { timeout: 10000 },
        );
        const size = JSON.stringify(result);
        if (!sizes.has(width)) sizes.set(width, size);
        if (
          size !== sizes.get(width) ||
          Math.abs(result.w - result.h * 1.25) > 1 ||
          !result.filled ||
          result.fit !== "cover"
        )
          issues.push({ path, width, result });
        if (
          process.env.EA_CROP_DIR &&
          /hear-the-wooden-racket-crack|paint-a-buenos-aires-line-in-fileteado/.test(
            path,
          )
        )
          await frame.screenshot({
            path:
              process.env.EA_CROP_DIR +
              "/" +
              path.split("/").pop() +
              width +
              ".jpg",
          });
      }
    } catch (e) {
      issues.push({ path, reason: e.message.slice(0, 180) });
    }
    if (++completed % 100 === 0) console.log(completed, issues.length);
  }
}
try {
  await Promise.all(Array.from({ length: 4 }, worker));
  console.log(paths.length, Object.fromEntries(sizes));
  assert.deepEqual(issues, []);
} finally {
  await browser.close();
}
