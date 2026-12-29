import { contact } from "@/components/site/content";

export const practiceChoices = [
  { value: "general", label: "whichever yoga suits me" },
  { value: "regular", label: "regular yoga" },
  { value: "prenatal", label: "prenatal yoga" },
  { value: "postnatal", label: "postnatal yoga" },
] as const;

export const timeChoices = [
  { value: "early", label: "early mornings", from: 5, to: 8 },
  { value: "morning", label: "mornings", from: 8, to: 11 },
  { value: "afternoon", label: "afternoons", from: 12, to: 16 },
  { value: "evening", label: "evenings", from: 17, to: 20 },
] as const;

export const DEVICE = "device";
export const places = [
  { group: "India", options: [{ label: "India", zone: "Asia/Kolkata" }] },
  { group: "UAE", options: [{ label: "the UAE", zone: "Asia/Dubai" }] },
  {
    group: "Canada",
    options: [
      { label: "Canada, Pacific time", zone: "America/Vancouver" },
      { label: "Canada, Mountain time", zone: "America/Edmonton" },
      { label: "Canada, Central time", zone: "America/Winnipeg" },
      { label: "Canada, Eastern time", zone: "America/Toronto" },
      { label: "Canada, Atlantic time", zone: "America/Halifax" },
    ],
  },
  {
    group: "USA",
    options: [
      { label: "the USA, Pacific time", zone: "America/Los_Angeles" },
      { label: "the USA, Mountain time", zone: "America/Denver" },
      { label: "the USA, Central time", zone: "America/Chicago" },
      { label: "the USA, Eastern time", zone: "America/New_York" },
    ],
  },
] as const;

export const allPlaces = places.flatMap((entry) => [...entry.options]);

/** Older names browsers still report for places in the list. */
const aliases: Record<string, string> = { "Asia/Calcutta": "Asia/Kolkata" };
export const canonicalZone = (zone: string) => aliases[zone] ?? zone;

function offsetMinutes(zone: string, at: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: zone,
    hourCycle: "h23",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
  }).formatToParts(at);
  const get = (type: string) =>
    Number(parts.find((part) => part.type === type)!.value);
  const wall = Date.UTC(
    get("year"),
    get("month") - 1,
    get("day"),
    get("hour"),
    get("minute"),
  );
  return Math.round((wall - at.getTime()) / 60000);
}

const clock = (minutes: number) => {
  const inDay = ((minutes % 1440) + 1440) % 1440;
  const hour = Math.floor(inDay / 60);
  const minute = inDay % 60;
  return `${hour % 12 || 12}${minute ? `:${String(minute).padStart(2, "0")}` : ""} ${hour < 12 ? "am" : "pm"}`;
};

/** A local window such as 5 to 8 am, and the same window on a clock in India. */
export function windowInIndia(zone: string, time: string, at = new Date()) {
  const slot = timeChoices.find((choice) => choice.value === time)!;
  const shift = offsetMinutes("Asia/Kolkata", at) - offsetMinutes(zone, at);
  const from = slot.from * 60;
  const to = slot.to * 60;
  const day = Math.floor((from + shift) / 1440);
  return {
    local: `${clock(from)} to ${clock(to)}`,
    india: `${clock(from + shift)} to ${clock(to + shift)}${day > 0 ? " the next day" : day < 0 ? " the day before" : ""}`,
    same: shift === 0,
  };
}

export type Booking = {
  name: string;
  practice: string;
  zone: string;
  place: string;
  time: string;
};

export function bookingMessage(booking: Booking, at = new Date()) {
  const practice = practiceChoices.find((p) => p.value === booking.practice)!;
  const time = timeChoices.find((t) => t.value === booking.time)!;
  const slot = windowInIndia(booking.zone, booking.time, at);
  const name = booking.name.trim();
  return [
    name ? `Namaste Girija, I’m ${name}.` : "Namaste Girija.",
    `I’d like a free class in ${practice.label}.`,
    `I live in ${booking.place}, and ${time.label} suit me best`,
    slot.same
      ? `(${slot.local}).`
      : `(${slot.local} for me, ${slot.india} in India).`,
  ].join(" ");
}

export const whatsappLink = (message: string) =>
  `https://wa.me/${contact.phoneDigits}?text=${encodeURIComponent(message)}`;
