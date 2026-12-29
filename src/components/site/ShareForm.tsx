"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  studentPractices,
  validateTestimonial,
  type Testimonial,
  type TestimonialErrors,
} from "@/lib/testimonial";
import { practiceOptions } from "@/lib/enquiry";

export default function ShareForm() {
  const form = useRef<HTMLFormElement>(null);
  const outcome = useRef<HTMLDivElement>(null);
  const attempt = useRef<{ body: string; id: string } | null>(null);
  const [errors, setErrors] = useState<TestimonialErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">(
    "idle",
  );

  useEffect(() => {
    if (status === "sent" || status === "failed") outcome.current?.focus();
  }, [status]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const fields = new FormData(event.currentTarget);
    const text = (key: string) => String(fields.get(key) ?? "").trim();
    const data: Testimonial = {
      name: text("name"),
      city: text("city"),
      practice: text("practice"),
      words: text("words"),
      consent: fields.get("consent") === "on",
    };
    const found = validateTestimonial(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      setStatus("idle");
      (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    const body = JSON.stringify({ ...data, website: text("website") });
    if (attempt.current?.body !== body)
      attempt.current = { body, id: crypto.randomUUID() };
    setStatus("sending");
    try {
      const reply = await fetch("/api/testimonial", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": attempt.current.id,
        },
        body,
        signal: AbortSignal.timeout(15000),
      });
      if (!reply.ok || (await reply.json()).ok !== true) throw new Error();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  const problem = (key: keyof Testimonial) =>
    errors[key] ? (
      <p id={`${key}-error`} className="field-error">
        {errors[key]}
      </p>
    ) : null;
  const marked = (key: keyof Testimonial) => ({
    "aria-invalid": !!errors[key],
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
  });

  if (status === "sent")
    return (
      <div
        className="enquiry-form form-status form-status--success"
        role="status"
        tabIndex={-1}
        ref={outcome}
      >
        <p>
          <strong>Thank you. Your words are with Girija.</strong>
          Nothing is published until Girija has read it.
        </p>
      </div>
    );

  return (
    <form
      ref={form}
      className="enquiry-form"
      onSubmit={submit}
      noValidate
      aria-label="Share a few words"
      aria-busy={status === "sending"}
    >
      {status === "failed" && (
        <div className="form-status" role="alert" tabIndex={-1} ref={outcome}>
          <p>
            We couldn’t confirm that your words were sent. They’re still here,
            so please try again.
          </p>
        </div>
      )}
      <div className="field">
        <label htmlFor="words">Your words</label>
        <textarea
          id="words"
          name="words"
          rows={6}
          maxLength={1200}
          required
          {...marked("words")}
        />
        {problem("words")}
      </div>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">First name</label>
          <input
            id="name"
            name="name"
            autoComplete="given-name"
            maxLength={60}
            required
            {...marked("name")}
          />
          {problem("name")}
        </div>
        <div className="field">
          <label htmlFor="city">City</label>
          <input
            id="city"
            name="city"
            autoComplete="address-level2"
            maxLength={80}
            required
            {...marked("city")}
          />
          {problem("city")}
        </div>
      </div>
      <div className="field">
        <label htmlFor="practice">Practice you took</label>
        <select
          id="practice"
          name="practice"
          defaultValue=""
          required
          {...marked("practice")}
        >
          <option value="" disabled>
            Choose one
          </option>
          {practiceOptions
            .filter((option) =>
              (studentPractices as readonly string[]).includes(option.value),
            )
            .map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
        </select>
        {problem("practice")}
      </div>
      <div>
        <label className="consent">
          <input
            type="checkbox"
            name="consent"
            required
            {...marked("consent")}
          />
          <span>
            Vagartha Yoga may publish these words on its website with my first
            name and city.
          </span>
        </label>
        {problem("consent")}
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="button" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send to Girija"}
      </button>
    </form>
  );
}
