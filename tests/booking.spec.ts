import { test, expect } from "@playwright/test";
import { bookingMessage, windowInIndia } from "../src/lib/booking";

const winter = new Date("2026-01-15T12:00:00Z");
const summer = new Date("2026-07-15T12:00:00Z");

for (const [zone, time, at, india] of [
  ["Asia/Kolkata", "early", winter, "5 am to 8 am"],
  ["Asia/Dubai", "evening", winter, "6:30 pm to 9:30 pm"],
  ["America/New_York", "early", winter, "3:30 pm to 6:30 pm"],
  ["America/New_York", "early", summer, "2:30 pm to 5:30 pm"],
  ["America/New_York", "evening", winter, "3:30 am to 6:30 am the next day"],
  ["America/Los_Angeles", "morning", winter, "9:30 pm to 12:30 am"],
  ["America/Los_Angeles", "evening", summer, "5:30 am to 8:30 am the next day"],
  ["America/Halifax", "afternoon", winter, "9:30 pm to 1:30 am"],
  ["Pacific/Auckland", "early", winter, "9:30 pm to 12:30 am the day before"],
] as const)
  test(`${time} in ${zone}, ${at === winter ? "January" : "July"}, is ${india} in India`, () => {
    expect(windowInIndia(zone, time, at).india).toBe(india);
  });

test("the message leaves out a name that was not given", () => {
  const booking = {
    name: "  ",
    practice: "prenatal",
    zone: "Asia/Dubai",
    place: "the UAE",
    time: "evening",
  };
  expect(bookingMessage(booking, winter)).toBe(
    "Namaste Girija. I’d like a free class in prenatal yoga. I live in the UAE, and evenings suit me best (5 pm to 8 pm for me, 6:30 pm to 9:30 pm in India).",
  );
});

test.describe("on the page", () => {
  test.use({ timezoneId: "America/Toronto" });

  test("the letter fills itself from the page and opens WhatsApp", async ({
    page,
  }) => {
    await page.goto("/");
    const letter = page.getByRole("group", { name: "Your message" });
    await expect(letter.getByLabel("Where you live")).toHaveValue(
      "America/Toronto",
    );
    for (const practice of ["regular", "prenatal", "postnatal"]) {
      await page
        .getByRole("link", { name: `Book a free ${practice} class` })
        .click();
      await expect(letter.getByLabel("Practice")).toHaveValue(practice);
      await expect(page.locator("#booking-heading")).toBeInViewport();
    }
    await letter.getByLabel("Your name").fill("Meera & Co?");
    await letter.getByLabel("Time of day").selectOption("evening");
    await expect(page.locator(".letter-time")).toContainText("the next day");
    const link = page.getByRole("link", { name: "Send on WhatsApp" });
    const url = new URL((await link.getAttribute("href"))!);
    expect(url.origin + url.pathname).toBe("https://wa.me/918971297242");
    expect(url.searchParams.get("text")).toMatch(
      /^Namaste Girija, I’m Meera & Co\?\. I’d like a free class in postnatal yoga\. I live in Canada, Eastern time, and evenings suit me best \(5 pm to 8 pm for me, .* in India\)\.$/,
    );
  });
});

for (const width of [320, 390, 768, 1440])
  test(`every blank in the letter can be opened and chosen from at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    const letter = page.getByRole("group", { name: "Your message" });
    for (const label of ["Practice", "Where you live", "Time of day"]) {
      const select = letter.getByLabel(label);
      const before = await select.inputValue();
      await select.click({ timeout: 5000 });
      await page.keyboard.press("ArrowDown");
      await page.keyboard.press("Enter");
      await expect(select).not.toHaveValue(before);
    }
  });

test.describe("somewhere not in the list", () => {
  test.use({ timezoneId: "Asia/Singapore" });

  test("the visitor's own time zone is offered", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByLabel("Where you live")).toHaveValue("device");
    await expect(page.locator(".letter")).toContainText(
      "the Asia/Singapore time zone",
    );
  });
});

for (const [path, api, open] of [
  ["/", "/api/enquiry", true],
  ["/share", "/api/testimonial", false],
] as const)
  test(`the form at ${path} checks, keeps and sends what was written`, async ({
    page,
  }) => {
    const seen: { key?: string; body: Record<string, unknown> }[] = [];
    await page.route(`**${api}`, async (route) => {
      seen.push({
        key: route.request().headers()["idempotency-key"],
        body: route.request().postDataJSON(),
      });
      await route.fulfill(
        seen.length === 1
          ? { status: 502, json: { ok: false } }
          : { json: { ok: true } },
      );
    });
    await page.goto(path);
    if (open) await page.getByText("I’d rather send an email").click();
    const form = page.locator(".enquiry-form");
    const send = form.getByRole("button", { name: "Send to Girija" });
    await send.click();
    await expect(form.locator('[aria-invalid="true"]').first()).toBeFocused();
    expect(seen).toHaveLength(0);

    await form.locator("[name=name]").fill("Asha");
    await form.locator("[name=practice]").selectOption("prenatal");
    if (open) {
      await form.locator("[name=email]").fill("asha@example.com");
      await form.locator("[name=message]").fill("Please tell me about fees.");
    } else {
      await form.locator("[name=city]").fill("Mysuru");
      await form
        .locator("[name=words]")
        .fill("I looked forward to every single class.");
      await form.getByRole("checkbox").check();
    }
    await send.click();
    await expect(form.getByRole("alert")).toBeFocused();
    await expect(form.locator("[name=name]")).toHaveValue("Asha");
    await send.click();
    await expect(page.locator(".form-status--success")).toBeFocused();
    expect(seen).toHaveLength(2);
    expect(seen[0]).toEqual(seen[1]);
  });
