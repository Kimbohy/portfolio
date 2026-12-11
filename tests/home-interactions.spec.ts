import { expect, test } from "@playwright/test";
import { projects } from "../const/works";

for (const slug of ["cards-tor", "phase-android-schedule"]) {
  test(`${slug} stack follows rapid selections, keyboard rotation and swipes`, async ({ page }) => {
    await page.goto("/");
    const images = projects.find(project => project.slug === slug)!.images;
    const stack = page.locator("#work").getByRole("button", { name: "Next project screenshot" })
      .locator("..").filter({ has: page.getByAltText(images[0].alt, { exact: true }) });
    const front = stack.locator("img").first();
    await stack.scrollIntoViewIfNeeded();
    await stack.evaluate(element => {
      const slides = element.querySelectorAll("img");
      slides[2].click();
      slides[1].click();
    });
    await expect(front).toHaveAttribute("alt", images[1].alt);

    // The pending selections put slides 2, 3, 1 at the front, in that order.
    await stack.getByRole("button").press("Enter");
    await expect(front).toHaveAttribute("alt", images[2].alt);
    const box = (await front.boundingBox())!;
    const x = box.x + box.width / 2;
    const y = box.y + box.height / 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + 90, y, { steps: 10 });
    await page.mouse.up();
    await expect(front).toHaveAttribute("alt", images[0].alt);

    await stack.getByAltText(images[1].alt, { exact: true }).dispatchEvent("click");
    await expect(front).toHaveAttribute("alt", images[1].alt);
  });
}

for (const mode of ["dev", "ml"]) {
  test(`${mode} skills fill the viewport throughout the loop and while dragged`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto(mode === "ml" ? "/?mode=ml" : "/");
    const strip = page.locator(`[data-mode="${mode}"] > :not([inert]) .scroller`);
    const track = strip.locator("ul");
    await expect(track).toHaveCSS("animation-name", "scroll");
    for (const width of [390, 1280, 1600]) {
      await page.setViewportSize({ width, height: 800 });
      await strip.scrollIntoViewIfNeeded();
      const result = await track.evaluate(list => {
        const items = Array.from(list.querySelectorAll("li"));
        const stride = items.find(item => item.ariaHidden === "true")!.offsetLeft - items[0].offsetLeft;
        const groupLength = items.filter(item => !item.ariaHidden).length;
        const gap = parseFloat(getComputedStyle(list).columnGap);
        const oldWidth = Math.max(3, Math.ceil(36 / groupLength)) * stride - gap;
        const clip = list.parentElement!.getBoundingClientRect();
        const animation = list.getAnimations()[0];
        const duration = Number(animation.effect!.getTiming().duration);
        animation.pause();
        let largestUncoveredEdge = 0;
        for (const fraction of [0, 0.25, 0.5, 0.75, 0.9, 0.99999, 1]) {
          animation.currentTime = duration * fraction;
          const boxes = items.map(item => item.getBoundingClientRect())
            .filter(box => box.right > clip.left && box.left < clip.right);
          if (!boxes.length) throw new Error(`Empty skills strip at ${fraction * 100}%`);
          largestUncoveredEdge = Math.max(largestUncoveredEdge, boxes[0].left - clip.left, clip.right - boxes.at(-1)!.right);
        }
        animation.play();
        return { largestUncoveredEdge, gap, speed: stride / duration, oldSpeed: oldWidth / 1_000_000 };
      });
      expect(result.largestUncoveredEdge).toBeLessThanOrEqual(result.gap + 1);
      expect(result.speed).toBeCloseTo(result.oldSpeed, 6);
    }
    const box = (await strip.boundingBox())!;
    const before = await strip.evaluate(el => el.scrollLeft);
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width / 2 + 130, box.y + box.height / 2, { steps: 8 });
    await expect(track).toHaveCSS("animation-play-state", "paused");
    expect(await strip.evaluate(el => el.scrollLeft)).not.toBe(before);
    await page.mouse.up();
    await expect(track).toHaveCSS("animation-play-state", "running");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(track).toHaveCSS("animation-name", "none");
  });
}
