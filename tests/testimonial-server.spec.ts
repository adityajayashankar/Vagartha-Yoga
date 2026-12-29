import { test, expect } from "@playwright/test";
import { POST } from "../src/app/api/testimonial/route";

const valid = {
  name: "Asha",
  city: "Mysuru",
  practice: "prenatal",
  words: "I looked forward to every class, even in the last month.",
  consent: true,
  website: "",
};
const before = {
  fetch: globalThis.fetch,
  key: process.env.RESEND_API_KEY,
  from: process.env.ENQUIRY_FROM,
};
let sent: Record<string, unknown> | null = null;
const send = (body: unknown, origin = "https://vagarthayoga.com") =>
  POST(
    new Request("https://vagarthayoga.com/api/testimonial", {
      method: "POST",
      headers: {
        origin,
        "content-type": "application/json",
        "Idempotency-Key": "16b41c7c-c769-4cc4-909b-ae81dceebc84",
      },
      body: JSON.stringify(body),
    }),
  );

test.beforeEach(() => {
  sent = null;
  process.env.RESEND_API_KEY = "test-only-placeholder";
  process.env.ENQUIRY_FROM = "Vagartha Yoga <website@vagarthayoga.com>";
  globalThis.fetch = async (_url, init) => {
    sent = JSON.parse(String(init?.body));
    return Response.json({ id: "controlled-provider-acceptance" });
  };
});
test.afterEach(() => {
  globalThis.fetch = before.fetch;
  if (before.key === undefined) delete process.env.RESEND_API_KEY;
  else process.env.RESEND_API_KEY = before.key;
  if (before.from === undefined) delete process.env.ENQUIRY_FROM;
  else process.env.ENQUIRY_FROM = before.from;
});

test("a student's words go only to Girija, with the consent on record", async () => {
  expect((await send(valid)).status).toBe(200);
  expect(sent!.to).toEqual(["vagarthayoga@gmail.com"]);
  expect(sent!.subject).toBe("Words from a student: Asha, Mysuru");
  expect(sent!.text).toContain(valid.words);
  expect(sent!.text).toContain("Agreed to be quoted on the website: yes");
});

for (const [name, change] of [
  ["no consent", { consent: false }],
  ["consent that is not true", { consent: "true" }],
  ["a line break in the name", { name: "Asha\r\nBcc: x@evil.example" }],
  ["an unknown practice", { practice: "general" }],
  ["words that are too short", { words: "Good" }],
  ["words that are too long", { words: "a".repeat(1201) }],
  ["a filled honeypot", { website: "https://spam.example" }],
] as const)
  test(`rejects ${name} before sending`, async () => {
    expect((await send({ ...valid, ...change })).status).toBe(400);
    expect(sent).toBeNull();
  });

test("rejects other origins, and never pretends to have sent", async () => {
  expect((await send(valid, "https://unrelated.example")).status).toBe(403);
  delete process.env.RESEND_API_KEY;
  expect((await send(valid)).status).toBe(503);
  expect(sent).toBeNull();
});
