import { readForm, response } from "@/lib/form-request";
import { sendTestimonial } from "@/lib/send-enquiry";
import { validateTestimonial, type Testimonial } from "@/lib/testimonial";

export const runtime = "nodejs";
export const maxDuration = 20;

export async function POST(request: Request) {
  const form = await readForm(request);
  if ("rejected" in form) return form.rejected;
  const { input, idempotencyKey } = form;
  const text = (key: string) =>
    typeof input[key] === "string" ? (input[key] as string).trim() : "";
  const data: Testimonial = {
    name: text("name"),
    city: text("city"),
    practice: text("practice"),
    words: text("words"),
    consent: input.consent === true,
  };
  const errors = validateTestimonial(data);
  if (Object.keys(errors).length) return response({ ok: false, errors }, 400);
  const result = await sendTestimonial(data, idempotencyKey);
  return result.ok
    ? response({ ok: true }, 200)
    : response(
        { ok: false, error: "We couldn’t confirm delivery. Please try again." },
        result.status,
      );
}
