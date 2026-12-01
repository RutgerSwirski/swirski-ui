import assert from "node:assert/strict";
import axe from "axe-core";

export async function verifyForms(browser, url) {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(7000);
  const role = (type, name) => page.getByRole(type, { name, exact: true });
  const focused = (locator) => locator.and(page.locator(":focus")).waitFor();

  try {
    await page.goto(`${url}?forms`);
    const email = role("textbox", "Order email");
    const gift = role("checkbox", "Gift wrap");
    const orderPlan = role("combobox", "Order plan");
    const submit = role("button", "Submit order");

    assert.equal(await email.getAttribute("aria-describedby"), await page.getByText("Receipt address").getAttribute("id"));
    assert.equal(await role("textbox", "Unavailable").isDisabled(), true);
    assert.equal(await role("textbox", "Currency").getAttribute("readonly"), "");
    assert.equal(await gift.evaluate((input) => input.indeterminate), true);
    await submit.click();
    await focused(email);
    await email.fill("wrong");
    assert.equal(await email.evaluate((input) => input.validity.typeMismatch), true);
    await email.fill("order@example.com");

    const delivery = role("radiogroup", "Delivery method");
    const post = delivery.getByRole("radio", { name: "Post", exact: true });
    const express = delivery.getByRole("radio", { name: "Express", exact: true });
    assert.equal(await delivery.getByRole("radio", { name: "Collect" }).isDisabled(), true);
    await post.press("Space");
    await post.press("ArrowRight");
    assert.equal(await express.isChecked(), true);
    await submit.click();
    await focused(orderPlan);
    await orderPlan.press("End");
    await page.getByRole("option", { name: "Pro" }).waitFor();
    await page.keyboard.press("Enter");
    await gift.press("Space");
    assert.equal(await gift.evaluate((input) => input.indeterminate), false);
    await role("textbox", "Reference").fill("REF-2");
    await submit.click();
    const receipt = await page.locator("[data-order-receipt]").textContent();
    assert.deepEqual(JSON.parse(receipt), {
      email: "order@example.com",
      delivery: "express",
      plan: "pro",
      currency: "EUR",
      gift: "yes",
      notes: "Doorbell",
      priority: "25",
      updates: "yes",
      reference: "REF-2",
    });

    await role("button", "Reset order").click();
    await page.waitForFunction(() => document.querySelector('[name="gift"]').indeterminate);
    assert.equal(await gift.isChecked(), false);
    assert.equal(await express.isChecked(), false);
    assert.equal(await role("textbox", "Reference").inputValue(), "REF-1");
    await orderPlan.getByText("Select an option").waitFor();

    const accountEmail = role("textbox", "Account email");
    const accountPlan = role("combobox", "Account plan");
    const save = role("button", "Save account");
    await save.click();
    await focused(accountEmail);
    await page.getByText("Enter an email address", { exact: true }).waitFor();
    await accountEmail.fill("account@example.com");
    await save.click();
    await focused(accountPlan);
    await page.getByText("Choose a plan", { exact: true }).waitFor();
    await accountPlan.and(page.locator('[aria-invalid="true"]')).waitFor();
    assert.equal(await accountPlan.evaluate((element) => getComputedStyle(element).borderTopColor), "rgb(163, 17, 87)");

    await page.addScriptTag({ content: axe.source });
    for (const scheme of ["light", "dark"]) {
      if (scheme === "dark") await role("button", "Change theme").click();
      const failures = await page.evaluate(async () => (await window.axe.run()).violations
        .filter(({ impact }) => impact === "serious" || impact === "critical")
        .map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) })));
      assert.deepEqual(failures, [], `Form accessibility violations in ${scheme} mode`);
    }

    await accountPlan.press("Home");
    await page.getByRole("option", { name: "Basic" }).waitFor();
    await page.keyboard.press("Enter");
    await save.click();
    await save.and(page.locator('[aria-busy="true"]:disabled')).waitFor();
    await page.locator("[data-account-receipt]").getByText('{"email":"account@example.com","plan":"basic"}').waitFor();

    const material = role("combobox", "Order material");
    const finishes = role("combobox", "Order finishes");
    const weight = role("textbox", "Order weight");
    const saveAdvanced = role("button", "Save advanced order");
    await saveAdvanced.click();
    await focused(material);
    await page.getByText("Choose a material", { exact: true }).waitFor();
    await material.fill("pro");
    await material.press("ArrowDown");
    await material.press("Enter");
    await finishes.press("ArrowDown");
    await finishes.press("Enter");
    await finishes.press("ArrowUp");
    await finishes.press("Enter");
    await role("button", "Remove Basic").click();
    await focused(finishes);
    await weight.fill("-0.4");
    await weight.press("ArrowUp");
    assert.equal(await weight.inputValue(), "-0.3");
    await saveAdvanced.click();
    await page.locator("[data-advanced-receipt]").getByText('{"material":"pro","finishes":["pro"],"weight":-0.3}').waitFor();

    await weight.fill("-0.30");
    await role("button", "Set weight to two").click();
    await focused(weight);
    assert.equal(await weight.inputValue(), "2");
    await weight.fill("2.");
    await role("button", "Reset advanced order").click();
    await focused(weight);
    assert.equal(await weight.inputValue(), "0");

    await verifyControlledFields(page);
    const touch = await browser.newPage({ hasTouch: true });
    try {
      await touch.goto(`${url}?forms`);
      const combo = touch.getByRole("combobox", { name: "Controlled choice" });
      await combo.tap();
      await touch.getByRole("option", { name: "Pro" }).tap();
      assert.equal(await combo.inputValue(), "Pro");
      assert.equal(await combo.getAttribute("aria-expanded"), "false");
      await touch.getByRole("button", { name: "Submit controlled fields" }).tap();
      await touch.locator("[data-controlled-receipt]").getByText('{"choice":"pro","number":"0"}').waitFor();
    } finally {
      await touch.close();
    }
  } finally {
    await page.close();
  }
}

async function verifyControlledFields(page) {
  const combo = page.getByRole("combobox", { name: "Controlled choice" });
  const number = page.getByRole("textbox", { name: "Controlled number" });
  const button = (name) => page.getByRole("button", { name, exact: true });
  // Change application state without an outside pointer-down closing the popup first.
  const setOptions = (mode) => button(`Options ${mode}`).dispatchEvent("click");
  const receipt = page.locator("[data-controlled-receipt]");
  await button("Submit controlled fields").click();
  assert.equal(await combo.evaluate((node) => node === document.activeElement && !node.validity.valid), true);
  await combo.click();
  await combo.press("Enter");
  assert.equal(await receipt.textContent(), "");
  const disabled = page.getByRole("option", { name: "Unavailable choice" });
  assert.equal(await disabled.getAttribute("aria-disabled"), "true");
  // Dispatch activation on the disabled option to test the component guard as well as ARIA.
  await disabled.dispatchEvent("click");
  assert.equal(await combo.getAttribute("aria-expanded"), "true");
  await page.getByRole("option", { name: "Basic", exact: true }).click();
  assert.equal(await combo.inputValue(), "Basic");
  assert.equal(await combo.evaluate((node) => node === document.activeElement), true);
  await combo.click();
  await combo.press("ArrowDown");
  await setOptions("replace");
  await page.getByRole("option", { name: "Replacement" }).waitFor();
  assert.equal(await combo.getAttribute("aria-activedescendant"), null);
  assert.equal(await page.getByRole("option", { name: "Replacement" }).count(), 1);
  await setOptions("loading");
  await page.getByText("Loading options", { exact: true }).waitFor();
  await combo.press("Enter");
  assert.equal(await receipt.textContent(), "");
  await setOptions("readonly");
  assert.equal(await combo.inputValue(), "Basic");
  assert.equal(await combo.getAttribute("aria-expanded"), "false");
  await setOptions("ready");
  assert.equal(await combo.getAttribute("aria-expanded"), "false");
  await combo.click();
  await setOptions("disabled");
  assert.equal(await combo.getAttribute("aria-expanded"), "false");
  await setOptions("ready");
  assert.equal(await combo.getAttribute("aria-expanded"), "false");
  await number.fill("5");
  assert.equal(await number.inputValue(), "0");
  await number.press("ArrowUp");
  assert.equal(await number.inputValue(), "0");
  await number.press("Enter");
  await receipt.getByText('{"choice":"basic","number":"0"}').waitFor();
  await number.fill("0.");
  assert.equal(await number.inputValue(), "0.");
  await button("Replace number").click();
  assert.equal(await number.inputValue(), "2");
  await number.press("Enter");
  await receipt.getByText('{"choice":"basic","number":"2"}').waitFor();
  await button("Reset controlled number").click();
  assert.equal(await number.inputValue(), "0");
  await number.fill("-");
  assert.equal(await number.inputValue(), "-");
  await number.press("Enter");
  assert.equal(await number.evaluate((node) => !node.validity.valid), true);
  assert.equal(await receipt.textContent(), '{"choice":"basic","number":"2"}');
}
