"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  DEVICE,
  allPlaces,
  bookingMessage,
  canonicalZone,
  practiceChoices,
  timeChoices,
  whatsappLink,
  windowInIndia,
} from "@/lib/booking";
import EnquiryForm from "./EnquiryForm";

const noSubscription = () => () => {};

/** A select that reads as part of the sentence and takes the width of its value. */
function Blank({
  label,
  value,
  shown,
  onChange,
  children,
}: {
  label: string;
  value: string;
  shown: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
}) {
  return (
    <span className="blank">
      <span aria-hidden="true">{shown}</span>
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {children}
      </select>
    </span>
  );
}

export default function Booking() {
  const deviceZone = useSyncExternalStore(
    noSubscription,
    () => canonicalZone(Intl.DateTimeFormat().resolvedOptions().timeZone),
    () => "Asia/Kolkata",
  );
  const listed = allPlaces.some((place) => place.zone === deviceZone);
  const [name, setName] = useState("");
  const [practice, setPractice] = useState("general");
  const [chosenPlace, setChosenPlace] = useState<string | null>(null);
  const [time, setTime] = useState("early");

  useEffect(() => {
    const choose = (event: MouseEvent) => {
      const link = (event.target as HTMLElement).closest<HTMLAnchorElement>(
        "a[data-practice]",
      );
      if (link) setPractice(link.dataset.practice!);
    };
    document.addEventListener("click", choose);
    return () => document.removeEventListener("click", choose);
  }, []);

  const placeValue = chosenPlace ?? (listed ? deviceZone : DEVICE);
  const zone = placeValue === DEVICE ? deviceZone : placeValue;
  const devicePlace = `the ${deviceZone.replaceAll("_", " ")} time zone`;
  const place =
    allPlaces.find((entry) => entry.zone === placeValue)?.label ?? devicePlace;
  const slot = windowInIndia(zone, time);
  const message = bookingMessage({ name, practice, zone, place, time });
  const timeLabel = timeChoices.find((choice) => choice.value === time)!.label;

  return (
    <section
      className="panel booking"
      id="book"
      aria-labelledby="booking-heading"
    >
      <div className="wrap">
        <h2 id="booking-heading">Book your free class</h2>
        <p className="lead">
          Fill in the gaps. This is the message Girija will receive.
        </p>
        <div className="letter" role="group" aria-label="Your message">
          <p>
            Namaste Girija, I’m{" "}
            <span className="blank blank-name" data-value={name || "your name"}>
              <input
                aria-label="Your name"
                autoComplete="given-name"
                maxLength={60}
                size={1}
                placeholder="your name"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </span>
            . I’d like a free class in{" "}
            <Blank
              label="Practice"
              value={practice}
              shown={
                practiceChoices.find((entry) => entry.value === practice)!.label
              }
              onChange={setPractice}
            >
              {practiceChoices.map((entry) => (
                <option key={entry.value} value={entry.value}>
                  {entry.label}
                </option>
              ))}
            </Blank>
            . I live in{" "}
            <Blank
              label="Where you live"
              value={placeValue}
              shown={place}
              onChange={setChosenPlace}
            >
              {allPlaces.map((option) => (
                <option key={option.zone} value={option.zone}>
                  {option.label}
                </option>
              ))}
              {!listed && <option value={DEVICE}>{devicePlace}</option>}
            </Blank>
            , and{" "}
            <Blank
              label="Time of day"
              value={time}
              shown={timeLabel}
              onChange={setTime}
            >
              {timeChoices.map((entry) => (
                <option key={entry.value} value={entry.value}>
                  {entry.label}
                </option>
              ))}
            </Blank>{" "}
            suit me best.
          </p>
        </div>
        <p className="letter-time" aria-live="polite">
          {slot.same
            ? `That is ${slot.local}.`
            : `That is ${slot.local} for you, and ${slot.india} in India.`}
        </p>
        <div className="actions">
          <a
            className="button"
            href={whatsappLink(message)}
            target="_blank"
            rel="noreferrer"
          >
            Send on WhatsApp
            <span className="sr-only"> (opens WhatsApp)</span>
          </a>
          <p>
            You can read it once more before it goes. Girija replies to agree a
            time.
          </p>
        </div>
        <details className="by-email" id="contact">
          <summary>I’d rather send an email</summary>
          <EnquiryForm />
        </details>
      </div>
    </section>
  );
}
