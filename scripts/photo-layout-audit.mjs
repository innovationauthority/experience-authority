import assert from "node:assert/strict";
import { chromium } from "@playwright/test";

// Run against a production build. Check rendered sizes, including late CSS overrides.
const base = process.env.EA_TEST_URL || "http://127.0.0.1:3100";
const browser = await chromium.launch({
  executablePath: process.env.EA_CHROME_PATH || undefined,
});
try {
  for (const width of [390, 768, 1440]) {
    const page = await browser.newPage({
      viewport: { width, height: 900 },
      reducedMotion: "reduce",
      hasTouch: width < 900,
      isMobile: width < 600,
    });
    let count = 0;
    const referenceSizes = new Map();
    for (const [path, selector, ratio = 1.5] of [
      ["/", ".front-cover .front-photo", width === 768 ? 1.25 : 1.5],
      ["/", ".front-picks .front-card .front-photo", width <= 740 ? 1 : 1.5],
      ["/", ".front-city-grid .front-photo", width <= 740 ? 1 : 1.5],
      ["/", ".ea-duet .duet-frame", width <= 740 ? 1 : 1.5],
      ["/", ".front-day .front-photo", 1.5],
      ["/", ".front-today .front-photo", width <= 740 ? 1 : 1.5],
      ["/", ".front-collections .front-photo", width <= 740 ? 1 : 1.5],
      ["/explore", ".experience-card .card-image"],
      ["/explore?view=list", ".list-view .card-image", width === 768 ? 1 : 1.5],
      ["/places", ".place-city-photo"],
      ["/places/japan", ".country-city-starts .place-city-photo"],
      ["/places", ".place-card-image"],
      ["/places/japan", ".experience-grid .card-image"],
      ["/places/japan/kyoto", ".ea-duet .duet-frame"],
      ["/places/japan/kyoto", ".chapter-preview-photo"],
      ["/places/japan/kyoto", ".experience-grid .card-image"],
      ["/fields", ".place-card-image"],
      ["/today", ".archive-card-image"],
      ["/today", ".daily-photo", 1.25],
      [
        "/journal/be-a-good-guest-at-a-shared-table",
        ".journal-article-image",
        1.25,
      ],
      ["/journal/before-the-first-sip", ".journal-article-image", 1.25],
      ["/partners", ".partner-cover > div", 1.25],
      ["/partners/hospitality/bologna", ".partner-cover > div", 1.25],
      ["/places/japan/kyoto", ".destination-opening-photo", 1.25],
      [
        "/collections/another-way-into-a-familiar-city",
        ".collection-detail-cover",
        1.25,
      ],
      ["/collections", ".collection-image"],
      [
        "/journal",
        ".journal-card:not(.journal-card-featured) .journal-card-media",
      ],
      ["/plan", ".journey-place-photo", width <= 700 ? 1 : 1.5],
      ["/plan?chapter=miami", ".trip-proposal-choice .trip-guide-photo"],
      [
        "/experiences/hear-the-drum-after-sunset",
        ".prototype-detail-photo",
        1.25,
      ],
      [
        "/experiences/portland-rise-from-the-waterfront-in-a-tram",
        ".prototype-detail-photo",
        1.25,
      ],
    ]) {
      const url = new URL(path, base).href;
      if (page.url() !== url) {
        const response = await page.goto(url, {
          waitUntil: "domcontentloaded",
        });
        assert.equal(response.status(), 200, url);
      }
      const frames = page.locator(selector + ":visible");
      // Today is omitted if it would repeat the day's lead photograph.
      if (selector === ".front-today .front-photo" && !(await frames.count()))
        continue;
      await frames.first().waitFor();
      await page.evaluate(() => document.fonts.ready);
      if (
        (path === "/" && !selector.includes(".front-cover")) ||
        (path.startsWith("/places") &&
          !selector.includes("destination-opening"))
      ) {
        const sizes = await frames.evaluateAll((nodes) =>
          nodes.map((node) => [node.clientWidth, node.clientHeight]),
        );
        // The local day is an editorial feature. On phones it spans the
        // full column, while the nearby cards use square thumbnails.
        const dayFeature = selector === ".front-day .front-photo";
        if (dayFeature) {
          const section = await page
            .locator(".front-day")
            .evaluate((el) => el.clientWidth);
          const fraction = sizes[0][0] / section;
          assert.ok(
            width <= 740
              ? Math.abs(1 - fraction) < 0.01
              : fraction >= 0.45 && fraction <= 0.55,
            "The day photograph should fill its editorial column",
          );
        }
        if (!referenceSizes.has(path)) referenceSizes.set(path, sizes[0]);
        const expected = dayFeature ? sizes[0] : referenceSizes.get(path);
        for (const [w, h] of sizes) {
          assert.ok(
            Math.abs(w - expected[0]) <= 1 && Math.abs(h - expected[1]) <= 1,
            `${width} ${selector} ${w}×${h} vs ${expected.join("×")}`,
          );
        }
      }
      const previews = page.locator("main template[data-photo-source]");
      if (await previews.count()) {
        const credits = page.locator(".page-photo-credits");
        await credits.locator("summary").waitFor();
        if (!(await credits.evaluate((el) => el.open)))
          await credits.locator("summary").click();
        await credits.locator("li a").first().waitFor();
      }
      const issues = await frames.evaluateAll(async (nodes, expected) => {
        const errors = [];
        for (const frame of nodes) {
          const image = frame.querySelector("img");
          if (!image) {
            errors.push("Missing photograph");
            continue;
          }
          image.loading = "eager";
          await image.decode();
          const rect = frame.getBoundingClientRect();
          const label = image.getAttribute("src");
          if (
            Math.abs(rect.width - rect.height * expected) > 1 ||
            Math.abs(image.clientWidth - frame.clientWidth) > 1 ||
            Math.abs(image.clientHeight - frame.clientHeight) > 1 ||
            getComputedStyle(image).objectFit !== "cover"
          )
            errors.push(label + " crop");
          const box = frame.closest("article, figure") || frame;
          const marker = box.querySelector("template[data-photo-source]");
          const detail = frame.matches(
            ".prototype-detail-photo,.journal-article-image,.daily-photo,.partner-cover > div,.destination-opening-photo,.collection-detail-cover",
          );
          const badge = box.querySelector("a.image-source-badge");
          if (detail && !badge) errors.push(label + " missing in-image credit");
          if (badge && frame.matches(".prototype-detail-photo")) {
            const creditRect = badge.getBoundingClientRect();
            const context = frame.querySelector(".context-photo-label");
            if (
              context &&
              context.getBoundingClientRect().bottom > creditRect.top - 3
            )
              errors.push(label + " photo note too close to credit");
            if (
              creditRect.left < rect.left ||
              creditRect.top < rect.top ||
              Math.abs(rect.right - creditRect.right - 8) > 1 ||
              Math.abs(rect.bottom - creditRect.bottom - 8) > 1
            )
              errors.push(label + " credit outside bottom right inset");
          }
          if (!detail && badge && !badge.href.includes("53443110493"))
            errors.push(label + " unexpected preview badge");
          const credit =
            badge ||
            Array.from(
              document.querySelectorAll(".page-photo-credits li a"),
            ).find(
              (a) =>
                a.getAttribute("href") === marker?.dataset.photoSource &&
                a.innerText.includes(marker.dataset.photoAuthor),
            );
          if (
            !credit ||
            credit.target !== "_blank" ||
            !credit.href.startsWith("https://") ||
            !credit.innerText.startsWith("Image: ") ||
            !credit.clientHeight ||
            credit.scrollWidth > credit.clientWidth + 1
          )
            errors.push(label + " credit");
        }
        if (document.documentElement.scrollWidth > innerWidth)
          errors.push("Horizontal overflow");
        return errors;
      }, ratio);
      assert.deepEqual(
        issues,
        [],
        [width, path, selector, ...issues].join(" "),
      );
      count += await frames.count();
    }
    console.log(width, count, "photo frames passed");
    await page.close();
  }
} finally {
  await browser.close();
}
