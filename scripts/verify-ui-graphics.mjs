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
      assert.equal(await read('#nested-graphics [data-swirski-component="checkerboard"]', "pointer-events"), "none");
      assert.match(await read('#nested-graphics [data-swirski-component="halftone"]', "background-image"), /radial-gradient/);
      const sticker = page.locator('#nested-graphics [data-swirski-shape="starburst"]');
      const [outline, shadow, offset] = await sticker.evaluate((element) => {
        const face = getComputedStyle(element, "::before");
        const shadow = getComputedStyle(element, "::after");
        return [face.clipPath, shadow.clipPath, shadow.transform];
      });
      assert.match(outline, /^polygon\(/);
      assert.equal(outline, shadow);
      assert.notEqual(offset, "none");
      assert.equal(await page.locator('#nested-graphics [data-swirski-shape]').count(), 5);
      await page.getByRole("button", { name: "Under pattern" }).click({ trial: true });
      assert.equal(await page.locator('#nested-graphics [data-swirski-component="shape"] [id]').count(), 0);
      assert.equal(await page.getByRole("img", { name: "Edition mark" }).getAttribute("width"), "60");
      assert.equal(await page.locator('#nested-graphics [role="separator"]').count(), 2);
      assert.match(await read('#nested-graphics [data-swirski-variant="hazard"]', "background-image"), /repeating-linear-gradient/);
      assert.equal(await page.locator("#nested-graphics .sw-marquee-static .sw-marquee-group").count(), 1);
      assert.equal(await page.locator('#nested-graphics .sw-marquee-group[aria-hidden="true"]').count(), 1);
      const pause = page.locator('#nested-graphics input[aria-label="Pause moving text"]');
      await pause.focus();
      await page.keyboard.press("Space");
      assert.equal(await read("#nested-graphics .sw-marquee:not(.sw-marquee-static) .sw-marquee-track", "animation-play-state"), "paused");
      await page.keyboard.press("Space");
      assert.equal(await read("#nested-graphics .sw-marquee:not(.sw-marquee-static) .sw-marquee-track", "animation-play-state"), "running");
      await page.emulateMedia({ reducedMotion: "reduce" });
      assert.equal(await pause.isVisible(), false);
      assert.equal(await read("#nested-graphics .sw-marquee:not(.sw-marquee-static) .sw-marquee-track", "animation-name"), "none");
      assert.equal(await page.locator('#nested-graphics .sw-marquee-group[aria-hidden="true"]').isVisible(), false);
      assert.equal(await page.locator("[data-provider-free]").count(), 1);
      assert.equal(await page.locator("[data-graphics-theme]").count(), 10);
      const matrix = await page.locator("[data-graphics-theme]").evaluateAll((sections) => {
        const rgb = (value) => (value.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number);
        const luminance = (value) => {
          const channels = rgb(value).map((channel) => {
            const normalized = channel / 255;
            return normalized <= 0.04045 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
          });
          return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
        };
        const contrast = (foreground, background) => {
          const [lighter, darker] = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
          return (lighter + 0.05) / (darker + 0.05);
        };
        return sections.map((section) => {
          const stickerFaces = [...section.querySelectorAll(".sw-sticker-face")];
          const marquee = section.querySelector('.sw-marquee[data-swirski-tone="blue"]');
          const marqueeStyle = getComputedStyle(marquee);
          const patterns = [...section.querySelectorAll('[data-patterns] > div')];
          const shapes = [...section.querySelectorAll('[data-swirski-component="shape"]')];
          return {
            theme: section.getAttribute("data-graphics-theme"),
            scheme: section.getAttribute("data-graphics-scheme"),
            stickerContrast: Math.min(...stickerFaces.map((face) => {
              const style = getComputedStyle(face);
              return contrast(style.color, style.backgroundColor);
            })),
            labelsFit: stickerFaces.every((face) => face.scrollWidth <= face.clientWidth + 1),
            marqueeContrast: contrast(marqueeStyle.color, marqueeStyle.backgroundColor),
            patternsVisible: patterns.every((pattern) => {
              const style = getComputedStyle(pattern);
              return contrast(style.color, style.backgroundColor) > 1.1;
            }),
            shapesVisible: shapes.every((shape) => {
              const style = getComputedStyle(shape);
              return style.fill !== "none" && style.stroke !== "none";
            }),
            horizontalSeparators: section.querySelectorAll('[role="separator"][aria-orientation="horizontal"]').length,
            verticalSeparators: section.querySelectorAll('[role="separator"][aria-orientation="vertical"]').length,
          };
        });
      });
      for (const result of matrix) {
        assert.ok(result.stickerContrast >= 4.5, `${result.theme}/${result.scheme} sticker contrast ${result.stickerContrast}`);
        assert.equal(result.labelsFit, true, `${result.theme}/${result.scheme} sticker labels overflow`);
        assert.ok(result.marqueeContrast >= 4.5, `${result.theme}/${result.scheme} marquee contrast ${result.marqueeContrast}`);
        assert.equal(result.patternsVisible, true, `${result.theme}/${result.scheme} patterns are not visible`);
        assert.equal(result.shapesVisible, true, `${result.theme}/${result.scheme} shapes are not visible`);
        assert.equal(result.horizontalSeparators, 6);
        assert.equal(result.verticalSeparators, 6);
      }
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      assert.deepEqual(errors, []);
    } finally {
      await page.close();
    }
  }
}
