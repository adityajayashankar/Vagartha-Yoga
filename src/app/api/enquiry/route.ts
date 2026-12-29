import { validateEnquiry, type Enquiry } from "@/lib/enquiry";
import { readForm, response } from "@/lib/form-request";
import { sendEnquiry } from "@/lib/send-enquiry";

export const runtime = "nodejs";
export const maxDuration = 20;

export async function POST(request: Request) {
  const form = await readForm(request);
  if ("rejected" in form) return form.rejected;
  const { input, idempotencyKey } = form;
  const keys = ["name", "email", "practice", "timezone", "message"] as const;
  if (keys.some((key) => typeof input[key] !== "string"))
    return response(
      { ok: false, error: "Please complete the enquiry form." },
      400,
    );
  const data = Object.fromEntries(
    keys.map((key) => [key, (input[key] as string).trim()]),
  ) as Enquiry;
  const errors = validateEnquiry(data);
  if (Object.keys(errors).length) return response({ ok: false, errors }, 400);

  const result = await sendEnquiry(data, idempotencyKey);
  return result.ok
    ? response({ ok: true }, 200)
    : response(
        {
          ok: false,
          error:
            "We couldn’t confirm delivery. Please try again or email Girija.",
        },
        result.status,
      );
}
