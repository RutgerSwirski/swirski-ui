import assert from "node:assert/strict";

export async function verifyCatalogue(browser, url, engine) {
  for (const mode of ["disabled", "enabled", "delayed"]) {
    const context = await browser.newContext({ javaScriptEnabled: mode !== "disabled", viewport: { width: 390, height: 800 } });
    let releaseScripts;
    try {
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      if (mode === "delayed") {
        const scripts = new Promise((resolve) => { releaseScripts = resolve; });
        await page.route("**/_next/**/*.js", async (route) => {
          await scripts;
          await route.continue().catch(() => {});
        });
      }
      await page.goto(url, { waitUntil: "commit" });
      await page.getByText("Filters", { exact: true }).click();
      await page.getByRole("searchbox", { name: "Search" }).fill("bag");
      await page.getByLabel("Category").selectOption("bags");
      await page.getByLabel("Collection").selectOption("workshop");
      await page.getByLabel("Sort").selectOption("price");
      if (releaseScripts) {
        releaseScripts();
        await page.waitForLoadState("load");
        assert.equal(await page.getByLabel("Category").inputValue(), "bags");
      }
      await page.getByRole("button", { name: "Apply filters" }).click();
      await page.waitForURL((destination) => destination.searchParams.get("q") === "bag");
      await page.getByText("Canvas field bag", { exact: true }).waitFor();
      assert.deepEqual([...new URL(page.url()).searchParams], [
        ["q", "bag"], ["category", "bags"], ["collection", "workshop"], ["sort", "price"],
      ]);
      await page.getByText("Filters", { exact: true }).click();
      await page.getByRole("link", { name: "Clear filters" }).click();
      await page.getByRole("link", { name: "Archive" }).click();
      await page.getByText("Denim shoulder bag", { exact: true }).waitFor();
      assert.equal(await page.getByRole("link", { name: "Archive" }).getAttribute("aria-current"), "page");
      await page.getByRole("link", { name: "All", exact: true }).click();
      await page.getByRole("link", { name: "Next" }).click();
      await page.getByRole("link", { name: "Page 2" }).waitFor();
      assert.equal(await page.getByRole("link", { name: "Page 2" }).getAttribute("aria-current"), "page");
      assert.equal(await page.getByRole("link", { name: "Next" }).count(), 0);
      await page.goBack();
      await page.getByText("Workwear jacket", { exact: true }).waitFor();
      await page.goForward();
      await page.getByText("Denim shoulder bag", { exact: true }).waitFor();
      assert.deepEqual(errors, []);
      console.log(`${engine}: packed Next catalogue passed with JavaScript ${mode}`);
    } finally {
      releaseScripts?.();
      await context.close();
    }
  }
}
