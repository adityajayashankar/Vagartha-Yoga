import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const slugs = [
  "a-wandering-mind",
  "why-the-nose",
  "when-thoughts-come",
  "you-are-not-your-thoughts",
  "twenty-one-thousand-breaths",
  "slow-breathing",
  "how-to-sit",
  "breathing-while-pregnant",
  "what-meditation-cannot-promise",
];
const pages = [
  "/meditation",
  "/breathing",
  "/reading",
  ...slugs.map((slug) => `/reading/${slug}`),
];

const violations = async (page: Page) =>
  (
    await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze()
  ).violations.map(({ id, nodes }) => [id, nodes.map((node) => node.html)]);

const openAll = async (page: Page) => {
  for (const details of await page.locator("details").all())
    if ((await details.getAttribute("open")) === null)
      await details.locator("summary").click();
};

for (const path of pages) {
  test(`${path}: fits, reads and links`, async ({ page, request }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (/Content Security Policy|Refused to/.test(message.text()))
        errors.push(message.text());
    });
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(path);
    await page.waitForSelector("html[data-cloth-live]", { state: "attached" });
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await openAll(page);
    for (const width of [1920, 1280, 1100, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 844 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `fits ${width}px`,
      ).toBe(true);
      // The gold border belongs to the cloth. No words may sit on it.
      expect(
        await page.locator("[data-cloth]").evaluateAll((cloths) => {
          const band = Math.round(
            Math.min(118, Math.max(72, innerHeight * 0.135)),
          );
          return cloths.flatMap((cloth) => {
            const edge = cloth.getBoundingClientRect().bottom - band;
            return [...cloth.querySelectorAll("h1, h2, p, a, button, label")]
              .filter((el) => el.checkVisibility())
              .filter((el) => el.getBoundingClientRect().bottom > edge + 1)
              .map((el) => el.textContent);
          });
        }),
        `border is clear at ${width}px`,
      ).toEqual([]);
    }
    const links = await page
      .locator('a[href^="/"]')
      .evaluateAll((all) => [
        ...new Set(all.map((link) => link.getAttribute("href")!)),
      ]);
    for (const link of links)
      expect((await request.get(link)).status(), link).toBe(200);
    expect(errors).toEqual([]);
  });

  test(`${path}: WCAG 2.2 AA`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    await openAll(page);
    expect(await violations(page)).toEqual([]);
  });
}

test("a sitting runs for its full length and ends with a welcome", async ({
  page,
}) => {
  await page.clock.install();
  await page.goto("/meditation");
  await page.getByRole("button", { name: "Start sitting" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("Close your eyes.");
  await expect(dialog.getByRole("timer")).toHaveText("20 minutes");
  expect(await violations(page)).toEqual([]);
  await page.clock.runFor(19 * 60_000 + 1000);
  await expect(dialog.getByRole("timer")).toHaveText("The last minute");
  await page.clock.runFor(60_000);
  await expect(dialog).toContainText("You gave yourself 20 minutes.");
  await dialog.getByRole("button", { name: "Return to the page" }).click();
  await expect(dialog).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Start sitting" }),
  ).toBeFocused();
});

test("a sitting can be shorter, and ended early", async ({ page }) => {
  await page.goto("/meditation");
  await page.getByRole("radio", { name: "5 minutes" }).check();
  await page.getByRole("button", { name: "Start sitting" }).click();
  await expect(page.getByRole("timer")).toHaveText("5 minutes");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("button", { name: "Start sitting" }).click();
  await page.getByRole("button", { name: "End early" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("the bell strikes at the start and three times at the end", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const strikes: number[] = [];
    Object.assign(window, { strikes });
    const start = OscillatorNode.prototype.start;
    OscillatorNode.prototype.start = function (when = 0) {
      if (this.frequency.value === 264) strikes.push(Math.round(when));
      return start.call(this, when);
    };
  });
  await page.goto("/meditation");
  await page.getByRole("radio", { name: "5 minutes" }).check();
  await page.getByRole("button", { name: "Start sitting" }).click();
  expect(
    await page.evaluate(
      () => (window as unknown as { strikes: number[] }).strikes,
    ),
  ).toEqual([0, 300, 305, 310]);
});

test("the cloth keeps time for the chosen breath", async ({ page }) => {
  await page.goto("/breathing");
  await page.getByRole("radio", { name: "One nostril at a time" }).check();
  await page.getByRole("button", { name: "Start breathing" }).click();
  const cue = page.locator(".breathe-cue");
  for (const text of ["In, left side", "Out, right side", "In, right side"])
    await expect(cue).toHaveText(text, { timeout: 8000 });
  await expect(page.getByText("Breath 2 of 6")).toBeVisible();
  await page.getByRole("button", { name: "Stop" }).click();
  await expect(cue).toHaveText("");

  await page
    .getByRole("button", { name: "Do this one with the cloth" })
    .click();
  await expect(cue).toHaveText("Breathe in");
  await expect(cue).toBeInViewport();
  await expect(page.locator("#pace")).toBeInViewport({ ratio: 0.8 });
});

test("the menu moves between pages and back to the home page's sections", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main" });
  await nav.getByRole("link", { name: "Meditation" }).click();
  await expect(page).toHaveURL(/\/meditation$/);
  await expect(nav.getByRole("link", { name: "Meditation" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  // The cloth starts again on the new page.
  await page.waitForSelector("html[data-cloth-live]", { state: "attached" });
  await expect(page.locator(".cloth canvas")).toHaveCount(1);
  await nav.getByRole("link", { name: "Girija" }).click();
  await expect(page.locator("#girija-heading")).toBeInViewport();
  await page.goto("/reading/why-the-nose");
  await page
    .locator(".article")
    .getByRole("link", { name: "Sit for 20 minutes" })
    .click();
  await expect(page.locator("#sit-heading")).toBeInViewport();
});

test("an article that does not exist says so", async ({ page }) => {
  const response = await page.goto("/reading/not-an-article");
  expect(response!.status()).toBe(404);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("the essay, the practices and the articles can be read", async ({
    page,
  }) => {
    await page.goto("/meditation");
    await expect(
      page.getByRole("heading", { name: "You will be bombarded" }),
    ).toBeVisible();
    await page.getByText("Look at a flame").click();
    await expect(
      page.getByText("Take out contact lenses first."),
    ).toBeVisible();
    await page.goto("/reading/how-to-sit");
    await expect(page.getByText("firm and pleasant")).toBeVisible();
  });
});
