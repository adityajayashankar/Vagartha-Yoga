import { practiceOptions, type Enquiry } from "./enquiry";
import type { Testimonial } from "./testimonial";

type Mail = { replyTo?: string; subject: string; text: string; key: string };

/** Sends to Girija only. The recipient is never taken from the request. */
async function sendToGirija({ replyTo, subject, text, key }: Mail) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM;
  if (!apiKey || !from) return { ok: false, status: 503 } as const;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": key,
      },
      body: JSON.stringify({
        from,
        to: ["vagarthayoga@gmail.com"],
        ...(replyTo ? { reply_to: replyTo } : {}),
        subject,
        text,
      }),
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    });
    if (!response.ok) return { ok: false, status: 502 } as const;
    const result = await response.json();
    return typeof result.id === "string" && result.id.length > 0
      ? ({ ok: true, status: 200 } as const)
      : ({ ok: false, status: 502 } as const);
  } catch {
    // Do not log personal messages, API keys, or provider response bodies.
    return { ok: false, status: 502 } as const;
  }
}

const practiceLabel = (value: string) =>
  practiceOptions.find((option) => option.value === value)!.label;

export function sendEnquiry(data: Enquiry, idempotencyKey: string) {
  const practice = practiceLabel(data.practice);
  return sendToGirija({
    key: `enquiry/${idempotencyKey}`,
    replyTo: data.email,
    subject: `Vagartha Yoga enquiry: ${practice}`,
    text: [
      `Name: ${data.name}`,
      `Reply to: ${data.email}`,
      `Practice: ${practice}`,
      `City / time zone: ${data.timezone || "Not supplied"}`,
      "",
      data.message,
    ].join("\n"),
  });
}

export function sendTestimonial(data: Testimonial, idempotencyKey: string) {
  const practice = practiceLabel(data.practice);
  return sendToGirija({
    key: `testimonial/${idempotencyKey}`,
    subject: `Words from a student: ${data.name}, ${data.city}`,
    text: [
      `Name: ${data.name}`,
      `City: ${data.city}`,
      `Practice: ${practice}`,
      "Agreed to be quoted on the website: yes",
      "",
      data.words,
    ].join("\n"),
  });
}
