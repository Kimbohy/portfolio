import { expect, test, type Page } from "@playwright/test";

async function fillDraft(page: Page) {
  const form = page.locator("#contact form");
  await form.getByLabel("Name").fill("Portfolio visitor");
  await form.getByLabel("Mail").fill("visitor@example.com");
  await form.getByLabel("Message").fill("Original message");
  return form;
}

for (const edit of [false, true]) {
  test(edit ? "successful sends keep later edits" : "successful sends clear the submitted draft", async ({ page }) => {
    await page.goto("/");
    const form = await fillDraft(page);
    const message = form.getByLabel("Message");
    const send = form.getByRole("button", { name: "Send" });
    const gate = Promise.withResolvers<void>();
    await page.route("**/api/send-email", async route => {
      expect(route.request().postDataJSON().message).toBe("Original message");
      await gate.promise;
      await route.fulfill({ json: { message: "Email sent successfully" } });
    });
    await send.click();
    await expect(form.locator("button[type=submit]")).toBeDisabled();
    if (edit) await message.fill("A later edit");
    gate.resolve();
    await expect(form.getByRole("status")).toHaveText("Thank you for your message!");
    await expect(message).toHaveValue(edit ? "A later edit" : "");
  });
}

test("failed sends retain the draft for retry", async ({ page }) => {
  await page.goto("/");
  const form = await fillDraft(page);
  await page.route("**/api/send-email", route => route.fulfill({ status: 500 }), { times: 1 });
  await form.getByRole("button", { name: "Send" }).click();
  await expect(form.getByRole("status")).toHaveText("Failed to send");
  await expect(form.getByLabel("Message")).toHaveValue("Original message");
  await expect(form.getByLabel("Mail")).toHaveValue("visitor@example.com");
  await page.route("**/api/send-email", route => route.fulfill({ json: {} }));
  await form.getByRole("button", { name: "Send" }).click();
  await expect(form.getByLabel("Message")).toBeEmpty();
});

test("contact inputs fit at phone, tablet and desktop widths", async ({ page }) => {
  await page.goto("/");
  const form = await fillDraft(page);
  const address = "a.long.email.address.for.a.portfolio.visitor@example.com";
  await form.getByLabel("Mail").fill(address);
  for (const width of [390, 768, 820, 1024, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    for (const label of ["Name", "Mail", "Message"]) {
      const field = form.getByLabel(label);
      const bounds = await field.boundingBox();
      expect(bounds!.width).toBeGreaterThan(100);
      expect(bounds!.x).toBeGreaterThanOrEqual(0);
      expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(width);
    }
    await expect(form.getByLabel("Mail")).toHaveValue(address);
  }
});
