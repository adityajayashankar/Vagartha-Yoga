import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const [width, height] of [
  [1920, 1080],
  [1440, 900],
  [1280, 800],
  [1024, 768],
  [768, 1024],
  [430, 932],
  [390, 844],
  [375, 812],
  [360, 800],
]) {
  test(`${width}px: layout, navigation, images and anchors`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (/Content Security Policy|Refused to/.test(message.text()))
        errors.push(message.text());
    });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.waitForSelector("html[data-cloth-live]", { state: "attached" });
    await page.screenshot({ path: `artifacts/qa-${width}-hero.png` });
    expect(
      await page.locator('a[href*="#"]').evaluateAll((links) =>
        links
          .map((link) => new URL((link as HTMLAnchorElement).href))
          .filter((url) => url.pathname === location.pathname)
          .map((url) => url.hash)
          .filter((hash) => document.querySelectorAll(hash).length !== 1),
      ),
    ).toEqual([]);
    for (const id of [
      "meaning",
      "practices",
      "breathe",
      "girija",
      "begin",
      "book",
      "questions",
    ]) {
      await page.locator(`#${id}`).scrollIntoViewIfNeeded();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `#${id} fits the width`,
      ).toBe(true);
    }
    // The gold border belongs to the cloth. No words may sit on it.
    expect(
      await page.locator("[data-cloth]").evaluateAll((cloths) => {
        const band = Math.round(
          Math.min(118, Math.max(72, innerHeight * 0.135)),
        );
        return cloths.flatMap((cloth) => {
          const edge = cloth.getBoundingClientRect().bottom - band;
          return [...cloth.querySelectorAll("h1, h2, p, a, button")]
            .filter((el) => el.getBoundingClientRect().bottom > edge + 1)
            .map((el) => el.textContent);
        });
      }),
    ).toEqual([]);
    if (width < 1088) {
      const menu = page.getByRole("button", { name: "Menu" });
      await menu.click();
      await page.keyboard.press("Escape");
      await expect(menu).toBeFocused();
      await menu.click();
      const nav = page.getByRole("navigation", { name: "Menu" });
      await nav.getByRole("link", { name: "Questions" }).click();
      await expect(nav).toHaveCount(0);
    } else {
      await page
        .getByRole("navigation", { name: "Main" })
        .getByRole("link", { name: "Questions" })
        .click();
    }
    const heading = page.locator("#questions-heading");
    await expect(heading).toBeInViewport();
    const header = await page.locator(".site-header").boundingBox();
    expect((await heading.boundingBox())!.y).toBeGreaterThan(header!.height);
    expect(errors).toEqual([]);
  });
}

test("photographs load, lead to their practice, and are credited", async ({
  page,
}) => {
  await page.goto("/");
  const photos = page.locator(".photo img");
  await expect(photos).toHaveCount(7);
  for (const photo of await photos.all()) {
    await photo.scrollIntoViewIfNeeded();
    await expect
      .poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
  }
  await page.getByRole("link", { name: "Expecting a baby" }).click();
  await expect(page.locator("#prenatal-heading")).toBeInViewport();
  const credit = page.locator(".made-by");
  await expect(credit).toHaveText("Made with love by Aspergrid.com");
  await expect(credit.getByRole("link")).toHaveAttribute(
    "href",
    "https://aspergrid.com",
  );
  await page.getByRole("link", { name: "Photographs" }).click();
  await expect(page.locator("#photographs")).toBeInViewport();
});

test("a photograph still loads after an earlier visitor left at once", async ({
  page,
  request,
}) => {
  await page.goto("/");
  const files = await page
    .locator(".photo source, .photo img")
    .evaluateAll((all) => [
      ...new Set(
        all.flatMap((node) =>
          node
            .getAttribute("srcset")!
            .split(", ")
            .map((entry) => entry.split(" ")[0]),
        ),
      ),
    ]);
  expect(files.length).toBeGreaterThan(40);
  await page.evaluate(
    (urls) =>
      Promise.all(
        urls.map((url, i) =>
          fetch(url, {
            cache: "no-store",
            signal: AbortSignal.timeout(2 + ((i * 7) % 40)),
          }).catch(() => {}),
        ),
      ),
    files,
  );
  for (const file of files) {
    const response = await request.get(file, { timeout: 5000 });
    expect(response.status(), file).toBe(200);
    expect(response.headers()["cache-control"], file).toContain("immutable");
  }
});

test("choosing a word in the verse shows its meaning", async ({ page }) => {
  await page.goto("/");
  const word = page.getByRole("button", { name: "वन्दे" });
  await word.focus();
  await page.keyboard.press("Enter");
  await expect(word).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".verse-gloss")).toHaveText(
    "vande means “I bow to”.",
  );
  await expect(page.locator(".verse-english [data-lit]")).toHaveText(
    "I bow to",
  );
});

for (const width of [1440, 360]) {
  test(`WCAG 2.2 AA checks at ${width}px including open disclosures and errors`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    // Text over the cloth is judged against the still, which axe can read.
    await page.goto("/");
    for (const summary of await page.locator("summary").all())
      await summary.click();
    await page.getByRole("button", { name: "Send to Girija" }).click();
    const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
    const result = await new AxeBuilder({ page }).withTags(tags).analyze();
    expect(result.violations).toEqual([]);
    if (width === 360) {
      await page.goto("/share");
      await page.getByRole("button", { name: "Send to Girija" }).click();
      const share = await new AxeBuilder({ page }).withTags(tags).analyze();
      expect(share.violations).toEqual([]);
    }
  });
}

test("skip link and visible keyboard focus", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  expect(
    await page
      .getByRole("link", { name: "Skip to content" })
      .evaluate((el) => getComputedStyle(el).outlineStyle),
  ).not.toBe("none");
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeInViewport();
});

test("privacy and custom 404 have metadata, accessible content and email route", async ({
  page,
}) => {
  await page.goto("/privacy");
  await expect(page).toHaveTitle("Your enquiry and privacy | Vagartha Yoga");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://vagarthayoga.com/privacy",
  );
  expect(
    (await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze())
      .violations,
  ).toEqual([]);
  const response = await page.goto("/page-that-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "isn’t here",
  );
  await expect(
    page.getByRole("link", { name: "Email Girija" }),
  ).toHaveAttribute("href", "mailto:vagarthayoga@gmail.com");
  expect(
    (await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze())
      .violations,
  ).toEqual([]);
});

test("the invitation page works but stays out of search", async ({
  page,
  request,
}) => {
  await page.goto("/share");
  await expect(page).toHaveTitle("Share a few words | Vagartha Yoga");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    "noindex, nofollow",
  );
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain(
    "/share",
  );
  await page.goto("/");
  await expect(page.locator('a[href*="/share"]')).toHaveCount(0);
});

test("security, canonical, social metadata, sitemap and robots", async ({
  page,
  request,
}) => {
  const response = await page.goto("/");
  const headers = response!.headers();
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["content-security-policy"]).toContain("'strict-dynamic'");
  expect(headers["content-security-policy"]).not.toContain(
    "script-src 'self' 'unsafe-inline'",
  );
  const nonce = headers["content-security-policy"].match(/nonce-([^']+)/)![1];
  const next = await request.get("/");
  expect(next.headers()["content-security-policy"]).not.toContain(nonce);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://vagarthayoga.com",
  );
  await expect(
    page.locator('meta[property="og:image"]').first(),
  ).toHaveAttribute("content", "https://vagarthayoga.com/social-card.png");
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    "content",
    "summary_large_image",
  );
  expect(
    JSON.parse(
      (await page
        .locator('script[type="application/ld+json"]')
        .textContent()) ?? "{}",
    )["@type"],
  ).toBe("Organization");
  expect((await request.get("/sitemap.xml")).status()).toBe(200);
  expect(await (await request.get("/robots.txt")).text()).toContain(
    "https://vagarthayoga.com/sitemap.xml",
  );
  for (const path of [
    "/favicon.ico",
    "/apple-touch-icon.png",
    "/social-card.png",
    "/cloth/wide.webp",
    "/cloth/tall.webp",
    "/cloth/border.webp",
  ])
    expect((await request.get(path)).status()).toBe(200);
  const redirect = await request.get("/test?hello=world", {
    headers: { Host: "www.vagarthayoga.com" },
    maxRedirects: 0,
  });
  expect(redirect.status()).toBe(308);
  expect(redirect.headers().location).toBe(
    "https://vagarthayoga.com/test?hello=world",
  );
});
