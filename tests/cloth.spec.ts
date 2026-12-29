import { test, expect, type Page } from "@playwright/test";

test.use({ viewport: { width: 1024, height: 700 } });

const live = "html[data-cloth-live]";
const ready = (page: Page) =>
  page.waitForSelector(live, { state: "attached", timeout: 30000 });
const picture = (page: Page) =>
  page.screenshot({ clip: { x: 0, y: 90, width: 1024, height: 560 } });
const settle = (page: Page) => page.waitForTimeout(2600);

test("the cloth weaves the name, moves, and can be held still", async ({
  page,
}) => {
  await page.goto("/");
  await ready(page);
  await expect(page.locator(".cloth canvas")).toHaveCount(1);
  await settle(page);
  const first = await picture(page);
  await page.waitForTimeout(1200);
  expect((await picture(page)).equals(first)).toBe(false);

  await page.getByRole("button", { name: "Hold the cloth still" }).click();
  await expect(
    page.getByRole("button", { name: "Let the cloth move" }),
  ).toBeVisible();
  await page.evaluate(() => scrollTo(0, 0));
  await settle(page);
  const held = await picture(page);
  await page.waitForTimeout(1200);
  expect((await picture(page)).equals(held)).toBe(true);
});

test("reduced motion shows a still cloth with every word in place", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await ready(page);
  await page.waitForTimeout(500);
  const first = await picture(page);
  await page.mouse.move(400, 300);
  await page.waitForTimeout(1200);
  expect((await picture(page)).equals(first)).toBe(true);
  expect(
    await page.evaluate(
      () =>
        document.getAnimations().filter((a) => a.playState === "running")
          .length,
    ),
  ).toBe(0);
});

test("three breaths run to the end, and can be stopped", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Start breathing" }).click();
  const cue = page.locator(".breathe-cue");
  await expect(cue).toHaveText("Breathe in");
  await expect(cue).toHaveText("Breathe out", { timeout: 6000 });
  await page.getByRole("button", { name: "Stop" }).click();
  await expect(cue).toHaveText("");
  await page.getByRole("button", { name: "Start breathing" }).click();
  await expect(page.getByText("Third breath")).toBeVisible({ timeout: 24000 });
  await expect(page.locator("#breathe-heading")).toContainText(
    "half a minute, just for you",
    { timeout: 14000 },
  );
  await expect(
    page.getByRole("button", { name: "Breathe again" }),
  ).toBeVisible();
});

test("without WebGL the words and a still cloth remain", async ({ page }) => {
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = (() =>
      null) as typeof HTMLCanvasElement.prototype.getContext;
  });
  await page.goto("/");
  await page.waitForTimeout(800);
  await expect(page.locator(live)).toHaveCount(0);
  await expect(page.locator(".hero-word")).toHaveCSS(
    "color",
    "rgb(134, 98, 26)",
  );
  await expect(page.locator(".cloth")).toHaveCSS(
    "background-image",
    /cloth\/wide\.webp/,
  );
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("everything is readable and WhatsApp still works", async ({ page }) => {
    await page.goto("/");
    for (const name of [
      "Yoga for one, with one teacher.",
      "Prenatal yoga",
      "Girija Jayashankar",
      "Book your free class",
    ])
      await expect(page.getByRole("heading", { name })).toBeVisible();
    await expect(page.locator(".hero-word")).toHaveText("वागर्थ");
    await expect(
      page.getByRole("link", { name: "Send on WhatsApp" }),
    ).toHaveAttribute("href", /^https:\/\/wa\.me\/918971297242\?text=/);
  });
});
