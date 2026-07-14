import { test } from "@playwright/test";
import { mkdirSync } from "node:fs";
import path from "node:path";

const SCREENSHOTS_DIR = path.join(process.cwd(), "screenshots");

const routes = [{ name: "home", path: "/" }];

test.beforeAll(() => {
  mkdirSync(SCREENSHOTS_DIR, { recursive: true });
});

for (const route of routes) {
  test(`capture ${route.name}`, async ({ page }, testInfo) => {
    await page.goto(route.path, { waitUntil: "networkidle" });

    // Scroll-triggered reveals (lib/animations' IntersectionObserver-based
    // Reveal/Stagger) only fire once their section actually enters the
    // viewport, which a fullPage screenshot does not simulate on its own.
    // Walk the whole page first so every section's animation has fired.
    await page.evaluate(async () => {
      const step = 400;
      const delay = 120;
      let scrolled = 0;
      // Re-read scrollHeight every iteration rather than snapshotting it
      // once: a one-time snapshot can under-report the final height (e.g.
      // before late layout settles), silently stopping the walk short and
      // leaving whatever is below never scrolled into view — which then
      // gets captured mid-way through its IntersectionObserver reveal.
      while (scrolled < document.body.scrollHeight) {
        window.scrollBy(0, step);
        scrolled += step;
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
      // Explicit final scroll to the true bottom as a safety net — cheap
      // and idempotent if the loop above already got there.
      window.scrollTo(0, document.body.scrollHeight);
      // Pause at the bottom: elements revealed on this last step (e.g. a
      // closing caption with its own animation delay) need time to finish
      // before we scroll away and capture.
      await new Promise((resolve) => setTimeout(resolve, 1000));
      window.scrollTo(0, 0);
    });

    // Let the final animations settle before capturing.
    await page.waitForTimeout(800);

    const viewport = testInfo.project.name.toLowerCase();
    await page.screenshot({
      path: path.join(SCREENSHOTS_DIR, `${route.name}-${viewport}.png`),
      fullPage: true,
    });
  });
}
