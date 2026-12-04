import assert from "node:assert/strict";

export async function verifyGraphics(browser, url) {
  for (const javaScriptEnabled of [false, true]) {
    const page = await browser.newPage({ javaScriptEnabled, viewport: { width: 320, height: 800 } });
    page.setDefaultTimeout(10_000);
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error" && /hydration|did not match/i.test(message.text())) errors.push(message.text());
    });
    try {
      await page.goto(url);
      await page.getByRole("heading", { name: "Graphic type wraps cleanly" }).waitFor();
      const read = (selector, property) => page.locator(selector).evaluate((element, key) => getComputedStyle(element).getPropertyValue(key), property);
      assert.equal((await read("#nested-graphics", "--sw-color-yellow")).trim().toLowerCase(), "#c9ff52");
      assert.equal(await read('[data-swirski-component="checkerboard"]', "pointer-events"), "none");
      assert.match(await read('[data-swirski-component="halftone"]', "background-image"), /radial-gradient/);
      const sticker = page.locator('[data-swirski-shape="starburst"]');
      const [outline, shadow, offset] = await sticker.evaluate((element) => {
        const face = getComputedStyle(element, "::before");
        const shadow = getComputedStyle(element, "::after");
        return [face.clipPath, shadow.clipPath, shadow.transform];
      });
      assert.match(outline, /^polygon\(/);
      assert.equal(outline, shadow);
      assert.notEqual(offset, "none");
      assert.equal(await page.locator('[data-swirski-shape]').count(), 6);
      await page.getByRole("button", { name: "Under pattern" }).click({ trial: true });
      assert.equal(await page.locator('[data-swirski-component="shape"] [id]').count(), 0);
      assert.equal(await page.getByRole("img", { name: "Edition mark" }).getAttribute("width"), "60");
      assert.equal(await page.getByRole("separator").count(), 1);
      assert.match(await read('[data-swirski-variant="hazard"]', "background-image"), /repeating-linear-gradient/);
      assert.equal(await page.locator(".sw-marquee-static .sw-marquee-group").count(), 1);
      assert.equal(await page.locator('.sw-marquee-group[aria-hidden="true"]').count(), 1);
      const pause = page.getByRole("checkbox", { name: "Pause moving text" });
      await pause.focus();
      await page.keyboard.press("Space");
      assert.equal(await read(".sw-marquee-track:not(.sw-marquee-static *)", "animation-play-state"), "paused");
      await page.keyboard.press("Space");
      assert.equal(await read(".sw-marquee-track:not(.sw-marquee-static *)", "animation-play-state"), "running");
      await page.emulateMedia({ reducedMotion: "reduce" });
      assert.equal(await pause.isVisible(), false);
      assert.equal(await read(".sw-marquee-track:not(.sw-marquee-static *)", "animation-name"), "none");
      assert.equal(await page.locator('.sw-marquee-group[aria-hidden="true"]').isVisible(), false);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      assert.deepEqual(errors, []);
    } finally {
      await page.close();
    }
  }
}
