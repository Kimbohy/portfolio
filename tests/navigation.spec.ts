import { expect, test } from "@playwright/test";
import { mlProjects, projects } from "../const/works";
import { portfolioHref } from "../utils/portfolioLinks";

test("mode changes update the URL and direct Work fragments scroll to ML", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to ML mode" }).click();
  await expect(page).toHaveURL("/?mode=ml");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Data scientist");
  await page.getByRole("button", { name: "Switch to DEV mode" }).click();
  await expect(page).toHaveURL("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Developer");

  await page.goto("/#work-ml");
  await expect(page).toHaveURL("/?mode=ml");
  await expect(page.locator("#work-ml")).toBeInViewport();
  await expect.poll(() => page.locator("#work-ml").evaluate(el =>
    Math.abs(el.getBoundingClientRect().top),
  )).toBeLessThan(2);
});

test("the directory lists each slug once and puts shared projects in the active group", async ({ page }) => {
  const dev = projects.map(project => project.slug);
  const ml = mlProjects.map(project => project.slug);
  const shared = dev.filter(slug => ml.includes(slug));
  await page.goto("/projects");
  for (const mode of ["dev", "ml"] as const) {
    if (mode === "ml") await page.getByRole("button", { name: "Switch to ML mode" }).click();
    const first = mode === "dev" ? dev : ml;
    const second = mode === "dev" ? ml : dev;
    const groups = [first.filter(slug => !shared.includes(slug)).concat(shared),
      second.filter(slug => !shared.includes(slug))];
    for (const [index, slugs] of groups.entries()) {
      const links = page.locator("main section").nth(index).getByRole("link");
      const expected = slugs.map(slug =>
        portfolioHref(`/projects/${slug}`, mode, dev.includes(slug) ? "dev" : "ml"),
      );
      await expect.poll(() => links.evaluateAll(nodes => nodes.map(a => a.getAttribute("href")))).toEqual(expected);
    }
  }
});

test("Phase detail thumbnails change the displayed image and caption", async ({ page }) => {
  await page.goto("/projects/phase-android-schedule");
  const gallery = page.getByRole("figure", { name: "Project images" });
  const second = gallery.getByRole("button", { name: /^View image 2:/ });
  await second.click();
  await expect(second).toHaveAttribute("aria-pressed", "true");
  await expect(gallery.locator("figcaption")).toContainText("2 / 9");
  await expect(gallery.locator("img").first()).toHaveAttribute("alt", "Phase Android launch screen");
});

test("Escape dismisses mobile navigation and returns keyboard focus", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const open = page.getByRole("button", { name: "Open navigation" });
  await open.click();
  await page.getByRole("link", { name: "Work", exact: true }).focus();
  await page.keyboard.press("Escape");
  await expect(open).toHaveAttribute("aria-expanded", "false");
  await expect(open).toBeFocused();
});
