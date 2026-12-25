import { test, expect } from "@playwright/test";
import rows from "../src/data/outline.json";
import fs from "node:fs";
test("every lesson serves source and a quiz", async ({ request }) => {
  for (const r of rows) {
    const response = await request.get("/course/" + r.slug);
    expect(response.status(), r.slug).toBe(200);
    expect(await response.text()).toContain("Quick quiz");
  }
});
test("progress survives reload", async ({ page }) => {
  await page.goto("/course/10-client-components");
  await page.getByRole("button", { name: "Increase" }).click();
  await expect(page.getByText(/Count 1/).first()).toBeVisible();
  await page.getByText("Mark as completed").click();
  await page.reload();
  await expect(page.getByRole("button", { name: "✓ Completed" })).toBeVisible();
});
test("student API lifecycle", async ({ request }) => {
  expect((await request.get("/api/admin")).status()).toBe(401);
  expect((await request.post("/api/students", { data: {} })).status()).toBe(
    400,
  );
  const r = await request.post("/api/students", {
    data: { name: "Ada", grade: 8 },
  });
  expect(r.status()).toBe(201);
  const url = "/api/students/" + (await r.json()).id;
  expect((await request.patch(url, { data: { grade: 9 } })).ok()).toBeTruthy();
  expect((await (await request.get(url)).json()).grade).toBe(9);
  expect((await request.delete(url)).ok()).toBeTruthy();
  expect((await request.get(url)).status()).toBe(404);
});
test("verification, checkout and password recovery", async ({ page }) => {
  const email = crypto.randomUUID() + "@example.test",
    password = crypto.randomUUID();
  async function submit(route: string, pass?: string, code?: string) {
    await page.goto("/" + route);
    await page.getByLabel("Email", { exact: true }).fill(email);
    if (pass) await page.getByLabel("Password", { exact: true }).fill(pass);
    if (code) await page.getByLabel("Code", { exact: true }).fill(code);
    await page.getByRole("button", { name: "Submit" }).click();
  }
  const read = () =>
    fs.readFileSync(".learnora-test/mail.txt", "utf8").trim().split(" ").pop()!;
  await submit("register", password);
  await expect(page.getByText(/LOCAL EMAIL DEMO/)).toBeVisible();
  await submit("verify-email", undefined, read());
  await page.waitForURL("**/login");
  await submit("login", password);
  await page.waitForURL("**/profile");
  expect((await page.request.get("/api/admin")).status()).toBe(403);
  await page.goto("/shop");
  await page.getByText("Add to cart").first().click();
  await page.getByText("Demo checkout").click();
  await expect(page.getByText("Order placed")).toBeVisible();
  await submit("forgot-password");
  await expect(page.getByText(/LOCAL EMAIL DEMO/)).toBeVisible();
  const code = read();
  await submit("reset-password", password, code);
  await page.waitForURL("**/login");
  await submit("reset-password", password, code);
  await expect(page.getByText("Invalid or expired code.")).toBeVisible();
});

test("roster controls and contact form", async ({ page }) => {
  await page.goto("/projects/students");
  await page.getByLabel("Student name").fill("Leela");
  await page.getByLabel("Grade", { exact: true }).fill("8");
  await page.getByRole("button", { name: "Create via action" }).click();
  await expect(page.getByText("Created", { exact: true })).toBeVisible();
  await page.getByText("Leela · Grade 8").first().click();
  await page.getByText("Edit", { exact: true }).first().click();
  await page.getByLabel("Student name").fill("Leela Rao");
  await page.getByRole("button", { name: "Update" }).click();
  await expect(page.getByText("Leela Rao · Grade 8").first()).toBeVisible();
  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Delete" }).click();
  await expect(page.getByRole("button", { name: "Delete" })).toHaveCount(0);
  await page.goto("/projects/contact");
  await page.getByLabel("Email", { exact: true }).fill("student@example.test");
  await page.getByLabel("Message").fill("Classroom check");
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.getByText("Message saved and sent.")).toBeVisible();
});
test("mobile course and gallery", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(390);
  await page.goto("/gallery");
  await page.getByAltText("Mountains 1").click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.reload();
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("verified administrator manages the catalogue", async ({ page }) => {
  const email = process.env.LEARNORA_E2E_ADMIN!,
    password = crypto.randomUUID();
  for (const route of ["register", "verify-email", "login"]) {
    await page.goto("/" + route);
    await page.getByLabel("Email", { exact: true }).fill(email);
    if (route === "verify-email")
      await page
        .getByLabel("Code")
        .fill(
          fs
            .readFileSync(".learnora-test/mail.txt", "utf8")
            .trim()
            .split(" ")
            .pop()!,
        );
    else await page.getByLabel("Password", { exact: true }).fill(password);
    await page.getByRole("button", { name: "Submit" }).click();
    if (route === "register")
      await expect(page.getByText(/LOCAL EMAIL DEMO/)).toBeVisible();
    else await page.waitForURL(route === "login" ? "**/profile" : "**/login");
  }
  expect((await page.request.get("/api/admin")).status()).toBe(200);
  await page.goto("/admin");
  const name = "Test product " + crypto.randomUUID();
  await page.getByLabel("name", { exact: true }).first().fill(name);
  await page.getByRole("button", { name: "Add", exact: true }).click();
  const item = page
    .locator("form")
    .filter({ has: page.locator('input[value="' + name + '"]') });
  await expect(item.getByRole("button", { name: "Update" })).toBeVisible();
  await item.getByRole("button", { name: "Delete" }).click();
  await expect(item).toHaveCount(0);
});
