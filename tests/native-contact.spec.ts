import { mock } from "node:test";
import { expect, test } from "@playwright/test";
import nodemailer from "nodemailer";
import { POST } from "../app/api/send-email/route";

test.use({ javaScriptEnabled: false });

test("a native POST delivers through the mail handler and redirects to a refreshable confirmation", async ({ page }) => {
  const transport = nodemailer.createTransport({ jsonTransport: true });
  const sent = mock.method(transport, "sendMail");
  const factory = mock.method(nodemailer, "createTransport", () => transport);
  const user = process.env.EMAIL_USER;
  const password = process.env.EMAIL_PASSWORD;
  process.env.EMAIL_USER = "portfolio@example.com";
  process.env.EMAIL_PASSWORD = "test-only";
  try {
    // Run the browser's actual form request through the route with an in-memory transport.
    await page.route("**/api/send-email", async route => {
      const request = route.request();
      expect(request.method()).toBe("POST");
      const response = await POST(new Request(request.url(), {
        method: request.method(), headers: request.headers(), body: request.postData(),
      }));
      expect(response.status).toBe(303);
      await route.fulfill({ status: response.status, headers: Object.fromEntries(response.headers) });
    });
    await page.goto("/");
    const form = page.locator("#contact form");
    await form.getByLabel("Name").fill("Native visitor");
    await form.getByLabel("Mail").fill("native@example.com");
    await form.getByLabel("Message").fill("Hello from the native form");
    await form.getByRole("button", { name: "Send" }).click();
    await expect(page).toHaveURL("/contact/sent");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Thank you for your message!");
    await page.reload();
    expect(sent.mock.callCount()).toBe(1);
    expect(sent.mock.calls[0].arguments[0]).toMatchObject({
      replyTo: "native@example.com", text: expect.stringContaining("Hello from the native form"),
    });

    const submit = (fields: Record<string, string>) => POST(new Request("http://localhost/api/send-email", {
      method: "POST", body: new URLSearchParams(fields),
    }));
    const values = { name: "Visitor", email: "visitor@example.com", message: "Hello" };
    expect((await submit({ ...values, website: "filled" })).status).toBe(303);
    expect((await submit({ ...values, email: "invalid" })).status).toBe(400);
    expect(sent.mock.callCount()).toBe(1);

    const json = await POST(new Request("http://localhost/api/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    }));
    expect(json.status).toBe(200);
    expect(await json.json()).toEqual({ message: "Email sent successfully" });
    expect(sent.mock.callCount()).toBe(2);
  } finally {
    factory.mock.restore();
    sent.mock.restore();
    if (user === undefined) delete process.env.EMAIL_USER;
    else process.env.EMAIL_USER = user;
    if (password === undefined) delete process.env.EMAIL_PASSWORD;
    else process.env.EMAIL_PASSWORD = password;
  }
});

test("the production API reports unavailable delivery in the submitted format", async ({ request }) => {
  const native = await request.post("/api/send-email", { form: {} });
  expect(native.status()).toBe(503);
  expect(await native.text()).toBe("Service unavailable");

  const json = await request.post("/api/send-email", { data: {} });
  expect(json.status()).toBe(503);
  expect(await json.json()).toEqual({ message: "Service unavailable" });
});
