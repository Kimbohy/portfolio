import { expect, test } from "@playwright/test";

for (const width of [390, 1280]) {
  for (const mode of ["dev", "ml"]) {
    test(`${mode} appearance at ${width}px`, async ({ page }) => {
      // Pin the canvas graphics budget so machines with fewer cores render the same terrain.
      await page.addInitScript(() => {
        Object.defineProperty(navigator, "hardwareConcurrency", { value: 8 });
        Object.defineProperty(navigator, "deviceMemory", { value: 8 });
      });
      await page.setViewportSize({ width, height: width === 390 ? 844 : 800 });
      await page.goto(mode === "ml" ? "/?mode=ml" : "/");
      const panel = page.locator(`[data-mode="${mode}"] > :not([inert])`);
      await expect(panel.locator("canvas").first()).toHaveJSProperty("width", width);
      if (width === 1280) {
        // The navigation uses a delayed spring on first mount.
        await expect(page.getByRole("button", { name: /Switch to/ })).toHaveCSS("opacity", "1");
      }
      await expect(page).toHaveScreenshot(`hero-${mode}-${width}.png`);
      if (mode === "dev") {
        await expect(panel.locator("form")).toHaveScreenshot(`contact-${width}.png`);
      }
    });
  }
}
