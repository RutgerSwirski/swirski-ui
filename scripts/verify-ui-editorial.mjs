import assert from "node:assert/strict";

export async function verifyEditorial(browser, url) {
  const page = await browser.newPage({ viewport: { width: 500, height: 800 }, reducedMotion: "reduce", javaScriptEnabled: false });
  try {
    await page.goto(url);
    const style = (selector, ...properties) => page.locator(selector).evaluate((element, keys) => {
      const css = getComputedStyle(element);
      return keys.map((key) => css[key]);
    }, properties);

    for (const variant of ["minimal", "outline", "flat", "elevated"]) {
      const [border, fill, shadow] = await style(`article[data-card="${variant}"]`, "borderTopWidth", "backgroundColor", "boxShadow");
      assert.equal(border === "0px", variant === "minimal");
      assert.equal(fill === "rgba(0, 0, 0, 0)", ["outline", "minimal"].includes(variant));
      const visibleShadow = shadow !== "none" && shadow.replace(/rgba\(0, 0, 0, 0\)(?: 0px){3,4}|[,\s]/g, "") !== "";
      assert.equal(visibleShadow, variant === "elevated", `${variant} shadow: ${shadow}`);
    }

    const [width, height, radius, animation] = await style('[data-skeleton="circle"]', "width", "height", "borderTopLeftRadius", "animationName");
    assert.equal(width, height);
    assert.ok(radius.endsWith("%") ? parseFloat(radius) >= 50 : Number(radius.replace("px", "")) >= parseFloat(width) / 2);
    assert.equal(animation, "none");
    assert.deepEqual(await style('[data-skeleton="image"]', "width", "height"), ["120px", "90px"]);
    assert.deepEqual(await style('[data-skeleton="text"]', "width", "height"), ["90px", "16px"]);
    assert.equal(await page.locator("figure > figcaption").textContent(), "Material study");

    assert.deepEqual(await style('[data-summary="compact"] > div', "paddingTop"), ["6px"]);
    assert.ok(["end", "right"].includes((await style('[data-summary="compact"] dd', "textAlign"))[0]));
    assert.deepEqual(await style('[data-summary="default"] > div', "paddingTop", "alignItems"), ["12px", "normal"]);
    assert.ok(await page.locator('[data-summary="compact"]').evaluate((node) => node.scrollWidth <= node.clientWidth));
    for (const [theme, expected] of Object.entries({ classic: 24, minimal: 21.12, industrial: 23.04, custom: 30 })) {
      const section = page.locator(`section[data-editorial-theme="${theme}"]`);
      const [padding] = await style(`section[data-editorial-theme="${theme}"]`, "paddingTop");
      assert.ok(Math.abs(parseFloat(padding) - expected) < 0.1, `${theme} section padding: ${padding}`);
      const ratio = await section.getByRole("link").evaluate((node) => {
        const luminance = (color) => {
          const channels = color.match(/\d+(?:\.\d+)?/g).slice(0, 3).map((value) => Number(value) / 255);
          const linear = channels.map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
          return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
        };
        const foreground = luminance(getComputedStyle(node).color);
        const background = luminance(getComputedStyle(node.parentElement).backgroundColor);
        return (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05);
      });
      assert.ok(ratio >= 4.5, `${theme} TextLink contrast: ${ratio}`);
    }

    const link = page.getByRole("link", { name: "Framework link" });
    await page.keyboard.press("Tab");
    assert.equal(await link.evaluate((node) => node === document.activeElement), true);
    assert.notEqual(await link.evaluate((node) => getComputedStyle(node).outlineStyle), "none");
    assert.equal(await link.evaluate((node) => getComputedStyle(node).textDecorationLine), "underline");
    const hover = page.getByRole("link", { name: "Hover link" });
    assert.equal(await hover.evaluate((node) => getComputedStyle(node).textDecorationLine), "none");
    await hover.hover();
    assert.equal(await hover.evaluate((node) => getComputedStyle(node).textDecorationLine), "underline");
    assert.deepEqual(await style('a[data-swirski-variant="standalone"]', "textDecorationLine"), ["none"]);
    await link.press("Enter");
    assert.equal(new URL(page.url()).hash, "#destination");
    assert.equal(await page.locator("article#destination").count(), 1);
    assert.equal(await page.getByRole("link", { name: "Linked card" }).locator("button, a, input, select").count(), 0);
  } finally {
    await page.close();
  }
}
