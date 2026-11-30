import assert from "node:assert/strict";
import axe from "axe-core";

function silentAudio() {
  const wav = Buffer.alloc(44 + 16_000 * 2);
  wav.write("RIFF");
  wav.writeUInt32LE(wav.length - 8, 4);
  wav.write("WAVEfmt ", 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(8_000, 24);
  wav.writeUInt32LE(16_000, 28);
  wav.writeUInt16LE(2, 32);
  wav.writeUInt16LE(16, 34);
  wav.write("data", 36);
  wav.writeUInt32LE(wav.length - 44, 40);
  return wav;
}

export async function verifyStudioComponents(browser, url, engine) {
  const page = await browser.newPage({ viewport: { width: 420, height: 800 }, reducedMotion: "reduce" });
  try {
    await page.route("**/studio-media.wav", (route) => route.fulfill({ contentType: "audio/wav", body: silentAudio() }));
    for (const preset of ["classic", "minimal", "industrial"]) {
      for (const scheme of ["light", "dark"]) {
        await page.goto(`${url}?studio=${preset}&scheme=${scheme}`);
        await page.getByRole("heading", { name: "Studio component fixture" }).waitFor();
        const layout = page.locator("[data-responsive-layout]");
        assert.equal(await page.locator("[data-provider-free-layout]").evaluate((node) => getComputedStyle(node).gap), "16px");
        assert.equal(await page.locator("[data-nested-layout]").evaluate((node) => getComputedStyle(node).gap), "20px");
        const layoutStyles = (locator) => locator.evaluate((node) => {
          const css = getComputedStyle(node);
          return [css.flexDirection, css.alignItems, css.justifyContent, css.flexWrap, css.rowGap, css.columnGap];
        });
        const base = await layoutStyles(layout);
        assert.deepEqual(base.slice(0, 5), ["column", "start", "center", "nowrap", "7px"]);
        const step = { classic: 4, minimal: 3.52, industrial: 3.84 }[preset];
        assert.ok(Math.abs(Number.parseFloat(base[5]) - step * 3) < 0.1);
        await page.setViewportSize({ width: 800, height: 800 });
        assert.deepEqual(await layoutStyles(layout), ["row", "center", "center", "wrap", "7px", "13px"]);
        await page.setViewportSize({ width: 1100, height: 800 });
        assert.deepEqual(await layoutStyles(layout), ["row", "center", "space-between", "wrap", "11px", "13px"]);
        const nested = await layoutStyles(page.locator("[data-isolated-layout]"));
        assert.deepEqual(nested.slice(0, 4), ["row", "center", "flex-start", "wrap"]);
        for (const gap of nested.slice(4)) assert.ok(Math.abs(Number.parseFloat(gap) - step * 4) < 0.1);
        await page.setViewportSize({ width: 420, height: 800 });
        for (const [kind, expected] of [["preset", [10, 12, 14].map((size) => Math.max(40, size * step))], ["custom", [40, 53, 79]]]) {
          const dimensions = await page.locator(`[data-icon-sizes="${kind}"] button`).evaluateAll((buttons) => buttons.map((button) => {
            const rect = button.getBoundingClientRect();
            return [rect.width, rect.height, getComputedStyle(button).paddingTop];
          }));
          assert.equal(dimensions.length, 3);
          for (const [index, [width, height, padding]] of dimensions.entries()) {
            // Browser layout engines round fractional CSS pixels differently on each axis.
            assert.ok(Math.abs(width - expected[index]) < 0.1 && Math.abs(height - expected[index]) < 0.1,
              `${preset} ${kind}: expected square ${expected[index]}px, got ${width} × ${height}`);
            assert.equal(padding, "0px");
          }
        }
        for (const kind of ["portrait", "landscape", "video", "iframe", "content"]) {
          const frame = page.locator(`[data-ratio-probe="${kind}"]`);
          const dimensions = await frame.evaluate((node) => {
            const frame = node.getBoundingClientRect();
            const child = node.firstElementChild.firstElementChild.getBoundingClientRect();
            return [frame.width, frame.height, child.width, child.height];
          });
          assert.deepEqual(dimensions.slice(0, 2), [200, 150], `${kind} frame`);
          if (kind !== "content") assert.deepEqual(dimensions.slice(2), [200, 150], `${kind} media fills frame`);
        }
        await page.addScriptTag({ content: axe.source });
        const violations = await page.evaluate(async () => (await window.axe.run("main", {
          runOnly: ["color-contrast", "label", "button-name", "aria-valid-attr-value"],
        })).violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) })));
        assert.deepEqual(violations, [], `${preset} ${scheme}`);
      }
    }

    const input = page.getByLabel("Project photos", { exact: true });
    await page.keyboard.press("Tab");
    assert.equal(await input.evaluate((node) => document.activeElement === node), true);
    const surface = page.getByText("Choose files", { exact: true });
    assert.notEqual(await surface.evaluate((node) => getComputedStyle(node).outlineStyle), "none");
    if (engine === "chromium") {
      const picker = page.waitForEvent("filechooser");
      await page.keyboard.press("Space");
      await (await picker).setFiles({ name: "photo.png", mimeType: "image/png", buffer: Buffer.from("image") });
      await page.getByRole("button", { name: "Remove photo.png" }).waitFor();
    }
    await input.setInputFiles({ name: "invalid.txt", mimeType: "text/plain", buffer: Buffer.from("invalid") });
    assert.equal(await input.getAttribute("aria-invalid"), "true");
    assert.match(await input.evaluate((node) => node.getAttribute("aria-describedby").split(" ")
      .map((id) => document.getElementById(id).textContent).join(" ")), /PNG only.*Check file types and limits/);

    await page.getByRole("button", { name: "+ Linen", exact: true }).press("Enter");
    await page.getByRole("button", { name: "Remove Linen" }).press("Enter");
    assert.equal(await page.getByRole("textbox", { name: "Materials" }).evaluate((node) => document.activeElement === node), true);

    const thumbnail = page.getByRole("button", { name: "Show image 2" });
    await thumbnail.press("Enter");
    assert.equal(await thumbnail.getAttribute("aria-current"), "true");
    assert.notEqual(await thumbnail.evaluate((node) => getComputedStyle(node).outlineStyle), "none");
    const opener = page.getByRole("button", { name: "Open fullscreen image" });
    await opener.press("Enter");
    const modal = page.getByRole("dialog", { name: "Image gallery" });
    await modal.getByRole("button", { name: "Zoom", exact: true }).press("Enter");
    const pan = modal.getByRole("group", { name: /Use arrow keys to pan/ });
    await pan.press("ArrowRight");
    const translation = await pan.locator(":scope > div").evaluate((node) => {
      const { m41, m42 } = new DOMMatrixReadOnly(getComputedStyle(node).transform);
      return { x: m41 / node.getBoundingClientRect().width * 1.5, y: m42 };
    });
    assert.ok(Math.abs(translation.x + 0.05) < 0.001 && translation.y === 0, "Keyboard pan should move 5% left");
    await page.keyboard.press("Escape");
    await modal.waitFor({ state: "hidden" });
    assert.equal(await opener.evaluate((node) => document.activeElement === node), true);

    const video = page.locator('video[aria-label="Project video"]');
    await video.scrollIntoViewIfNeeded();
    const selector = 'video[aria-label="Project video"]';
    await page.waitForFunction((selector) => document.querySelector(selector)?.hasAttribute("src"), selector, { timeout: 8000 });
    assert.equal(await video.evaluate((node) => node.controls && node.paused), true);

    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.reload();
    await video.scrollIntoViewIfNeeded();
    await page.waitForFunction((selector) => document.querySelector(selector)?.paused === false, selector, { timeout: 8000 });
    assert.equal(await video.evaluate((node) => node.controls), true);
    await video.evaluate((node) => node.pause());
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForFunction((selector) => document.querySelector(selector).getBoundingClientRect().top > innerHeight, selector);
    const settleIntersection = () => page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    await settleIntersection();
    await video.scrollIntoViewIfNeeded();
    await settleIntersection();
    assert.equal(await video.evaluate((node) => node.paused), true);
    await page.setViewportSize({ width: 320, height: 800 });
    const archive = page.getByRole("button", { name: "Archive project" });
    await archive.press("Enter");
    const viewport = page.locator('[data-swirski-component="toast-viewport"]');
    const toast = viewport.getByRole("group", { name: "Notification" });
    await toast.getByRole("heading", { name: "Project archived" }).waitFor();
    assert.equal(await archive.evaluate((node) => document.activeElement === node), true);
    const position = await viewport.boundingBox();
    assert.ok(position.x >= 0 && position.x + position.width <= 320 && Math.abs(position.x + position.width / 2 - 160) < 1);
    assert.equal(await viewport.evaluate((node) => node.closest("[data-swirski-color-scheme]")?.getAttribute("data-swirski-color-scheme")), "dark");
    const action = toast.getByRole("button", { name: "Undo archive" });
    await page.keyboard.press("Tab");
    assert.equal(await action.evaluate((node) => document.activeElement === node), true);
    await page.keyboard.press("Enter");
    await toast.getByRole("heading", { name: "Project restored" }).waitFor();
    assert.equal(await archive.evaluate((node) => document.activeElement === node), true);
    await page.addScriptTag({ content: axe.source });
    const notificationContrast = await page.evaluate(async () => (await window.axe.run('[data-swirski-component="toast-viewport"]', { runOnly: ["color-contrast", "button-name"] })).violations.map(({ id }) => id));
    assert.deepEqual(notificationContrast, []);
    console.log(`${engine}: Studio component keyboard, media, and six preset/scheme checks passed.`);
  } finally {
    await page.close();
  }
}
