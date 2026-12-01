import assert from "node:assert/strict";
import axe from "axe-core";

async function audit(page, state) {
  if (!(await page.evaluate(() => Boolean(window.axe)))) {
    await page.addScriptTag({ content: axe.source });
  }
  const violations = await page.evaluate(async () => (await window.axe.run()).violations
    .filter(({ impact }) => impact === "serious" || impact === "critical")
    .map(({ id, nodes }) => ({ id, nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })) })));
  assert.deepEqual(violations, [], `Serious or critical axe violations in ${state}`);
}

const tabColors = (tab) => tab.evaluate((element) => {
  const { color, backgroundColor } = getComputedStyle(element);
  return [color, backgroundColor];
});

const focused = (locator) => locator.and(locator.page().locator(":focus")).waitFor();

export async function verifyInteractions(browser, url, name) {
  const context = await browser.newContext();
  const page = await context.newPage();
  page.setDefaultTimeout(7000);
  const role = (kind, name) => page.getByRole(kind, { name, exact: true });
  const press = (key) => page.keyboard.press(key);
  try {
    await page.goto(`${url}?interactions`);
    await role("heading", "Interaction checks").waitFor();
    await audit(page, "default controls");
    const alertTrigger = role("button", "Delete archived piece");
    const alert = role("alertdialog", "Delete the archived piece?");
    await alertTrigger.click();
    const cancel = alert.getByRole("button", { name: "Cancel" });
    const confirm = alert.getByRole("button", { name: "Confirm deletion" });
    await focused(cancel);
    assert.equal(await alert.getAttribute("aria-modal"), "true");
    const descriptionId = await alert.getAttribute("aria-describedby");
    assert.equal(await page.locator(`[id="${descriptionId}"]`).textContent(), "This action cannot be undone.");
    assert.equal(await alert.evaluate((element) => getComputedStyle(element).backgroundColor), "rgb(253, 241, 223)");
    await page.emulateMedia({ reducedMotion: "reduce" });
    assert.equal(await cancel.evaluate((element) => getComputedStyle(element).transitionDuration), "0s");
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.mouse.click(5, 5);
    assert.equal(await alert.count(), 1);
    await cancel.press("Enter");
    await alert.waitFor({ state: "hidden" });
    await focused(alertTrigger);
    assert.equal(await page.locator("[data-alert-attempts]").textContent(), "0");
    await alertTrigger.press("Enter");
    await focused(cancel);
    await press("Tab");
    await focused(confirm);
    await press("Enter");
    await confirm.and(page.locator('[aria-busy="true"]:disabled')).waitFor();
    await press("Escape");
    assert.equal(await alert.count(), 1);
    await alert.getByRole("status").getByText("Deletion failed").waitFor();
    await confirm.click();
    await alert.waitFor({ state: "hidden" });
    await focused(alertTrigger);
    assert.equal(await page.locator("[data-alert-submissions]").textContent(), "0");

    const firstTab = role("tab", "One");
    const secondTab = role("tab", "Two");
    await firstTab.press("ArrowRight");
    await focused(secondTab);
    assert.deepEqual(await tabColors(secondTab), ["rgb(255, 255, 255)", "rgb(0, 87, 255)"]);
    await role("tabpanel", "Two").waitFor();
    await role("checkbox", "Accept terms").press("Space");
    assert.equal(await role("checkbox", "Accept terms").isChecked(), true);
    await role("switch", "Notifications").press("Space");
    assert.equal(await role("switch", "Notifications").isChecked(), true);
    await page.locator("summary").filter({ hasText: "Disclosure heading" }).press("Enter");
    await page.getByText("Disclosure body", { exact: true }).waitFor();
    const cursors = role("radiogroup", "Cursor");
    await cursors.locator('[aria-checked="true"]').press("ArrowRight");
    await focused(cursors.locator('[aria-checked="true"]'));

    await role("button", "Actions").press("Enter");
    await focused(role("menuitem", "Archive"));
    await press("r");
    await focused(role("menuitem", "Rename"));
    await audit(page, "open action menu");
    await press("Tab");
    await page.getByRole("menu").waitFor({ state: "hidden" });
    await focused(role("button", "After standalone menu"));
    await role("button", "Actions").press("ArrowUp");
    await focused(role("menuitem", "Rename"));
    await press("Shift+Tab");
    await page.getByRole("menu").waitFor({ state: "hidden" });
    await focused(role("button", "Open dialog"));
    await role("button", "Actions").press("ArrowUp");
    await focused(role("menuitem", "Rename"));
    await press("Escape");
    await focused(role("button", "Actions"));

    const tip = role("tooltip", "Changes are saved immediately.");
    const tipTrigger = role("button", "Save changes");
    assert.match(await tipTrigger.getAttribute("aria-describedby"), /tooltip/);
    await tipTrigger.hover();
    await tip.waitFor();
    await tip.hover();
    await page.waitForTimeout(220);
    await page.waitForFunction(() => {
      const tooltip = document.querySelector('[role="tooltip"]:hover');
      return tooltip && !tooltip.hidden && getComputedStyle(tooltip).opacity === "1";
    });
    await press("Escape");
    await tip.waitFor({ state: "hidden" });
    await tipTrigger.focus();
    await tip.waitFor();
    await focused(tipTrigger);
    await press("Escape");
    await tip.waitFor({ state: "hidden" });
    await focused(tipTrigger);

    const combo = role("combobox", "Color");
    await role("button", "Submit color").click();
    await focused(combo);
    await combo.press("End");
    await role("option", "Red").waitFor();
    await page.locator("[data-shrink]").evaluate((button) => button.click());
    await page.waitForFunction(() => {
      const combo = document.getElementById("fixture-color");
      return document.getElementById(combo.getAttribute("aria-activedescendant"))?.textContent === "Blue";
    });
    await press("Enter");
    await role("button", "Submit color").click();
    await page.locator("output").getByText("blue").waitFor();
    await role("button", "Reset color").click();
    await combo.getByText("Select an option").waitFor();

    const dialogTrigger = role("button", "Open dialog");
    await dialogTrigger.press("Enter");
    const parent = role("dialog", "Parent dialog");
    await parent.waitFor();
    const drawerTrigger = role("button", "Open drawer");
    await focused(drawerTrigger);
    assert.equal(await page.evaluate(() => document.body.style.overflow), "hidden");
    assert.ok(await page.locator("main").evaluate((el) => el.inert));
    await press("Shift+Tab");
    await focused(role("button", "Done with dialog"));
    await drawerTrigger.press("Enter");
    const drawer = role("dialog", "Child drawer");
    await drawer.waitFor();
    const popoverTrigger = role("button", "Open popover");
    await focused(popoverTrigger);
    await popoverTrigger.press("Enter");
    await role("dialog", "Nested popover").waitFor();
    await role("combobox", "Nested color").press("ArrowDown");
    await page.getByRole("listbox").waitFor();
    await press("Escape");
    await page.getByRole("listbox").waitFor({ state: "hidden" });
    const nestedActions = role("dialog", "Nested popover").getByRole("button", { name: "Actions" });
    await nestedActions.press("Enter");
    await focused(role("menuitem", "Archive"));
    await press("Escape");
    await focused(nestedActions);
    await press("Escape");
    await focused(popoverTrigger);
    await audit(page, "open drawer");
    await press("Escape");
    await focused(drawerTrigger);
    assert.equal(await page.evaluate(() => document.body.style.overflow), "hidden");
    await press("Escape");
    await focused(dialogTrigger);
    assert.equal(await page.evaluate(() => document.body.style.overflow), "");
    assert.equal(await page.locator("main").evaluate((el) => el.inert), false);

    for (const [mode, top] of [["initial", "Child drawer"], ["siblings", "Sibling dialog"]]) {
      await page.goto(`${url}?interactions=${mode}`);
      await role("dialog", top).waitFor();
      await page.waitForFunction(() => document.activeElement?.closest('[role="dialog"]'));
      await press("Escape");
      await role("dialog", top).waitFor({ state: "hidden" });
      await role("dialog", "Parent dialog").waitFor();
      await focused(role("button", "Open drawer"));
      assert.equal(await page.evaluate(() => document.body.style.overflow), "hidden");
      await press("Escape");
      await role("dialog", "Parent dialog").waitFor({ state: "hidden" });
      assert.equal(await page.evaluate(() => document.body.style.overflow), "");
    }

    await page.goto(`${url}?interactions`);
    const themeToggle = role("switch", "Dark mode");
    await themeToggle.press("Space");
    assert.ok(await themeToggle.isChecked());
    await secondTab.hover();
    assert.deepEqual(await tabColors(secondTab), ["rgb(11, 11, 12)", "rgb(255, 212, 0)"]);

    const summary = (name) => page.locator("summary").filter({ hasText: name });
    await summary("Second grouped item").press("Enter");
    await page.getByText("Second grouped details", { exact: true }).waitFor();
    await page.getByText("First grouped details", { exact: true }).waitFor({ state: "hidden" });
    await summary("Controlled grouped item").press("Space");
    await page.locator("[data-native-requests]").getByText("1", { exact: true }).waitFor();
    assert.ok(await page.getByText("Second grouped details", { exact: true }).isVisible());
    assert.equal(await page.getByText("Controlled grouped details", { exact: true }).isVisible(), false);
    const mixed = role("checkbox", "Controlled mixed input");
    await mixed.press("Space");
    assert.deepEqual(await mixed.evaluate(({ checked, indeterminate }) => [checked, indeterminate]), [false, true]);

    const observer = await context.newPage();
    try {
      await observer.goto(`${url}?interactions`);
      const observe = (targetPage, value) => targetPage.locator("[data-storage-peer]").getByText(value, { exact: true }).waitFor();
      await observe(observer, "0");
      await page.bringToFront();
      await role("button", "Increment storage twice").click();
      await observe(page, "2");
      await observe(observer, "2");
      await observer.evaluate(() => localStorage.clear());
      await observe(page, "0");
      await role("button", "Increment storage twice").click();
      await role("button", "Reset storage").click();
      await observe(observer, "0");
      assert.equal(await page.evaluate(() => localStorage.getItem("swirski-fixture-count")), null);
    } finally {
      await observer.close();
    }

    for (const variant of ["dialog", "drawer"]) {
      await page.goto(`${url}?interactions=shadow-${variant}`);
      const host = page.locator("[data-shadow-modal-host]");
      const shadowTrigger = host.locator("[data-shadow-modal-trigger]");
      await shadowTrigger.press("Enter");
      const dialog = host.locator('[role="dialog"]');
      await dialog.waitFor();
      const outside = page.locator("[data-document-background]");
      await page.waitForFunction(() => document.body.style.overflow === "hidden");
      assert.equal(await host.evaluate((element) => Boolean(element.closest("[inert]"))), false,
        "The active modal's shadow host must stay interactive");
      assert.notEqual(await outside.getAttribute("inert"), null);
      assert.notEqual(await shadowTrigger.getAttribute("inert"), null);

      await host.evaluate((element) => {
        const late = document.createElement("button");
        late.textContent = "Late shadow background";
        late.dataset.lateShadow = "";
        element.shadowRoot.append(late);
      });
      await host.locator("[data-late-shadow][inert]").waitFor({ state: "attached" });

      const first = role("button", "First shadow action");
      const last = role("button", "Last shadow action");
      await focused(first);
      await outside.evaluate((element) => element.focus());
      await focused(first);
      await press("Shift+Tab");
      await focused(last);
      await press("Tab");
      await focused(first);

      await press("Escape");
      await dialog.waitFor({ state: "hidden" });
      await focused(shadowTrigger);
      assert.equal(await outside.getAttribute("inert"), null);
      assert.equal(await shadowTrigger.getAttribute("inert"), null);
      assert.equal(await host.locator("[data-late-shadow]").getAttribute("inert"), null);
      assert.equal(await page.evaluate(() => document.body.style.overflow), "");

      await shadowTrigger.press("Enter");
      await focused(first);
      await host.locator("[data-swirski-backdrop]").dispatchEvent("pointerdown", { button: 0, composed: true, bubbles: true });
      await dialog.waitFor({ state: "hidden" });
      await focused(shadowTrigger);
    }

    if (name === "chromium") {
      await page.emulateMedia({ forcedColors: "active" });
      await page.goto(`${url}?interactions`);
      const trigger = role("button", "Actions");
      await trigger.press("Tab");
      await press("Shift+Tab");
      await focused(trigger);
      await page.waitForFunction(() => {
        const tabColors = (tab) => tab.evaluate((element) => {
  const { color, backgroundColor } = getComputedStyle(element);
  return [color, backgroundColor];
});

const focused = document.activeElement;
        return focused?.matches(":focus-visible") && getComputedStyle(focused).outlineStyle === "solid";
      });
      await trigger.press("Enter");
      await focused(role("menuitem", "Archive"));
      await page.waitForFunction(() => getComputedStyle(document.activeElement).outlineStyle === "solid");
    }
  } finally {
    await context.close();
  }

  const mobile = await browser.newPage({ hasTouch: true, viewport: { width: 375, height: 700 } });
  try {
    await mobile.goto(`${url}?interactions`);
    await mobile.getByRole("button", { name: "Open dialog" }).tap();
    await mobile.getByRole("dialog", { name: "Parent dialog" }).waitFor();
    await mobile.getByRole("button", { name: "Done with dialog" }).tap();
    await mobile.getByRole("dialog").waitFor({ state: "hidden" });
    await mobile.getByRole("button", { name: "Open navigation menu" }).tap();
    await mobile.getByRole("dialog", { name: "Navigation menu" }).waitFor();
    await mobile.getByRole("button", { name: "Close mobile menu" }).tap();
    await mobile.getByRole("dialog").waitFor({ state: "hidden" });
  } finally {
    await mobile.close();
  }
}
