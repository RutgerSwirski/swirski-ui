import assert from "node:assert/strict";
import axe from "axe-core";

export async function verifyThemes(browser, url, engine) {
  const page = await browser.newPage();
  const styles = (selector, properties) => page.locator(selector).evaluate((node, keys) => {
    const css = getComputedStyle(node);
    return keys.map((key) => css[key]);
  }, properties);
  try {
    await page.goto(`${url}?themes`);
    const button = '[data-themed="primary"]';
    assert.deepEqual(await styles('[data-themed="classic"]', ["backgroundColor", "color", "borderTopWidth", "borderRadius", "paddingLeft", "height", "fontSize"]),
      ["rgb(0, 87, 255)", "rgb(255, 255, 255)", "4px", "0px", "24px", "52px", "14px"]);
    for (const key of ["backgroundColor", "color", "borderTopWidth", "borderRadius", "paddingLeft", "height", "fontSize", "boxShadow"]) {
      assert.deepEqual(await styles('[data-themed="standalone"]', [key]), await styles('[data-themed="classic"]', [key]));
    }
    assert.deepEqual(await styles('[data-themed="industrial"]', ["backgroundColor", "borderTopWidth", "borderRadius"]),
      ["rgb(61, 82, 69)", "2px", "3px"]);
    assert.deepEqual(await styles(button, ["backgroundColor", "color", "borderTopWidth", "borderRadius", "paddingLeft", "fontWeight", "transitionDuration"]),
      ["rgb(37, 77, 128)", "rgb(255, 255, 255)", "1px", "14px", "18px", "600", "0.18s"]);
    assert.deepEqual(await styles('[data-themed="card"]', ["borderRadius", "borderTopWidth"]), ["12px", "1px"]);
    assert.deepEqual(await styles('[data-themed="card-content"]', ["paddingLeft"]), ["19px"]);
    const [titleSize, titleLeading] = await styles('[data-themed="card-heading"]', ["fontSize", "lineHeight"]);
    assert.ok(Math.abs(Number.parseFloat(titleSize) - 43.2) < 0.001, `Unexpected title size ${titleSize}`);
    assert.equal(titleLeading, "48px");
    assert.deepEqual(await styles('[aria-label="Theme option"]', ["paddingLeft"]), ["9px"]);
    assert.deepEqual(await styles('[data-themed="invalid"]', ["borderTopColor", "borderRadius"]), ["rgb(171, 22, 55)", "6px"]);
    assert.deepEqual(await styles('[data-themed="disabled"]', ["backgroundColor", "color"]), ["rgb(232, 236, 242)", "rgb(76, 85, 100)"]);
    assert.deepEqual(await styles('[data-themed="portal"]', ["backgroundColor", "borderTopWidth", "borderRadius"]), ["rgb(255, 255, 255)", "1px", "12px"]);
    const state = page.getByRole("textbox", { name: "Theme draft" });
    await page.keyboard.press("Escape");
    await state.fill("Keep this draft");
    await page.getByRole("button", { name: "Toggle custom scheme" }).click();
    await page.waitForFunction((selector) =>
      getComputedStyle(document.querySelector(selector)).backgroundColor === "rgb(41, 78, 128)", button);
    assert.deepEqual(await styles(button, ["backgroundColor", "borderRadius"]), ["rgb(41, 78, 128)", "14px"]);
    assert.equal(await state.inputValue(), "Keep this draft");
    assert.equal((await styles('[data-themed="classic"]', ["backgroundColor"]))[0], "rgb(0, 87, 255)");

    await page.addScriptTag({ content: axe.source });
    for (const scheme of ["dark", "light"]) {
      if (scheme === "light") {
        await page.getByRole("button", { name: "Toggle custom scheme" }).click();
        await page.waitForFunction((selector) =>
          getComputedStyle(document.querySelector(selector)).backgroundColor === "rgb(37, 77, 128)", button);
      }
      const violations = await page.evaluate(async () => (await window.axe.run()).violations
        .filter(({ impact }) => impact === "serious" || impact === "critical")
        .map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) })));
      assert.deepEqual(violations, [], `Theme accessibility violations for ${scheme}`);
    }

    await page.emulateMedia({ reducedMotion: "reduce" });
    assert.deepEqual(await styles(button, ["transitionDuration"]), ["0s"]);
    if (engine === "chromium") {
      await page.emulateMedia({ forcedColors: "active" });
      await page.keyboard.press("Tab");
      await page.locator(button).focus();
      assert.equal((await styles(button, ["outlineStyle"]))[0], "solid");
    }
  } finally {
    await page.close();
  }
}
